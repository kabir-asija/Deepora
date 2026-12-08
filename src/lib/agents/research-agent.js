
import {
  StateGraph,
  Annotation,
  START,
  END,
} from "@langchain/langgraph";

import { generateGeminiResponse } from "@/lib/gemini-utils";

const MODEL = "gemini-3.1-flash-lite";

// Define the information passed between agent stages.
const ResearchState = Annotation.Root({
  topic: Annotation(),
  depth: Annotation(),
  plan: Annotation(),
  draft: Annotation(),
  report: Annotation(),
});

// Helper function for Gemini requests.
async function askGemini(prompt) {
  return generateGeminiResponse({ prompt });
}

// Stage 1: Research Planner
async function plannerNode(state) {
  const plan = await askGemini(`
You are Deepora's research planning agent.

Research topic: ${state.topic}
Research depth: ${state.depth}

Create a structured research plan.

Include:
1. Main research objective.
2. Important questions to investigate.
3. Key concepts and areas to cover.
4. Potential challenges or limitations.
5. Suggested report structure.

Return a clear, numbered plan.
`);

  return { plan };
}

// Stage 2: Research Writer
async function writerNode(state) {
  const draft = await askGemini(`
You are Deepora's research writing agent.

Research topic: ${state.topic}
Research depth: ${state.depth}

Research plan:
${state.plan}

Write a detailed research report following this plan.

Include:
1. Title
2. Executive summary
3. Introduction
4. Main findings and analysis
5. Advantages and disadvantages where relevant
6. Challenges and limitations
7. Conclusion

Instructions:
- Use clear Markdown headings.
- Explain concepts with useful detail.
- Do not invent statistics, citations, URLs or sources.
- Clearly identify uncertain or potentially outdated information.
- Do not claim to have performed live web research.

Write the complete report.
`);

  return { draft };
}

// Stage 3: Quality Reviewer
async function reviewerNode(state) {
  const report = await askGemini(`
You are Deepora's research quality reviewer.

Research topic: ${state.topic}

Review the following research report:

${state.draft}

Check:
1. Whether the report addresses the topic.
2. Whether important sections are missing.
3. Whether explanations are clear.
4. Whether unsupported claims or invented sources appear.
5. Whether the conclusion follows from the analysis.

Improve the report where necessary.

Return ONLY the complete revised report in Markdown.
Do not include your review notes.
`);

  return { report };
}

// Connect the three agent stages.
const workflow = new StateGraph(ResearchState)
  .addNode("planner", plannerNode)
  .addNode("writer", writerNode)
  .addNode("reviewer", reviewerNode)
  .addEdge(START, "planner")
  .addEdge("planner", "writer")
  .addEdge("writer", "reviewer")
  .addEdge("reviewer", END);

// Compile the agent.
const researchAgent = workflow.compile();

// Public function to run research.
export async function runResearchAgent({
  topic,
  depth = "standard",
}) {
  if (!topic?.trim()) {
    throw new Error("Research topic is required.");
  }

  if (!["quick", "standard", "deep"].includes(depth)) {
    throw new Error("Invalid research depth.");
  }

  const result = await researchAgent.invoke({
    topic: topic.trim(),
    depth,
  });

  return {
    topic,
    depth,
    plan: result.plan,
    report: result.report,
  };
}
