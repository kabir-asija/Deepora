
import { gemini, MODEL } from "@/lib/gemini";

const MAX_ATTEMPTS = 3;
const INITIAL_DELAY = 1500;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getErrorDetails(error) {
  const message = String(error?.message || error || "");
  const status = Number(
    error?.status ||
    error?.statusCode ||
    error?.response?.status ||
    0
  );

  return {
    message,
    status,
    name: error?.name || "",
    code: String(error?.code || ""),
  };
}

function isDailyQuotaError(message) {
  return /per day|daily quota|requests per day|limit:\s*\d+.*day|quota exceeded/i.test(
    message
  );
}

function isRetryableError(error) {
  const { message, status, name, code } = getErrorDetails(error);

  if (isDailyQuotaError(message)) return false;

  if ([408, 429, 500, 502, 503, 504].includes(status)) {
    return true;
  }

  if (
    /timeout|timed out|temporarily unavailable|network|fetch failed|socket|connection reset/i.test(
      message
    )
  ) {
    return true;
  }

  if (
    ["RequestTimeoutError", "AbortError"].includes(name) ||
    ["ECONNRESET", "ETIMEDOUT", "ECONNREFUSED"].includes(code)
  ) {
    return true;
  }

  if (/empty response/i.test(message)) {
  return true;
}

  return false;
}

function getFriendlyError(error) {
  const { message } = getErrorDetails(error);

  if (isDailyQuotaError(message)) {
    return {
      code: "GEMINI_QUOTA_EXCEEDED",
      message:
        "Gemini API daily quota has been exceeded. Please try again after your quota resets.",
    };
  }

  if (/api key|unauthorized|permission denied|forbidden/i.test(message)) {
    return {
      code: "GEMINI_AUTH_ERROR",
      message:
        "Gemini authentication failed. Please check your API configuration.",
    };
  }

  if (/timeout|timed out|RequestTimeoutError|AbortError/i.test(message)) {
    return {
      code: "GEMINI_TIMEOUT",
      message:
        "Gemini took too long to respond. Please try your research again.",
    };
  }

  return {
    code: "GEMINI_ERROR",
    message:
      "Gemini could not complete your request. Please try again later.",
  };
}

export async function generateGeminiResponse({
  prompt,
  model = MODEL,
  maxAttempts = MAX_ATTEMPTS,
}) {
  if (!prompt || !prompt.trim()) {
    throw new Error("Gemini prompt cannot be empty.");
  }

  let lastError;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await gemini.interactions.create({
        model,
        input: prompt,
      });

      const answer = response.output_text?.trim();

      if (!answer) {
        throw new Error("Gemini returned an empty response.");
      }

      return answer;
    } catch (error) {
      lastError = error;

      const { message } = getErrorDetails(error);

      console.error(
        `Gemini attempt ${attempt}/${maxAttempts} failed:`,
        message
      );

      // Never retry a daily quota or permanent error.
      if (!isRetryableError(error)) {
        break;
      }

      if (attempt < maxAttempts) {
        const waitTime = INITIAL_DELAY * 2 ** (attempt - 1);

        console.log(`Retrying Gemini in ${waitTime}ms...`);

        await delay(waitTime);
      }
    }
  }

  const friendlyError = getFriendlyError(lastError);

  const finalError = new Error(friendlyError.message);
  finalError.code = friendlyError.code;

  throw finalError;
}
