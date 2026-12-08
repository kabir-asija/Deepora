"use client";

import { useState } from "react";
import { FileDown } from "lucide-react";

export default function ExportPDFButton({ project }) {
  const [loading, setLoading] = useState(false);

  async function handleExport() {
    try {
      setLoading(true);

      const element = document.getElementById("research-report-content");

      if (!element) {
        throw new Error("Research report content not found.");
      }

      // Load PDF library only when the user clicks Export.
      const html2pdf = (await import("html2pdf.js")).default;

      const safeTitle = (project.title || "Deepora Research")
        .replace(/[<>:"/\\|?*]/g, "-")
        .trim();

      const options = {
        margin: [12, 12, 15, 12],
        filename: `${safeTitle}.pdf`,
        image: {
          type: "jpeg",
          quality: 0.98,
        },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false,
          onclone: (clonedDocument) => {
            const report = clonedDocument.getElementById(
              "research-report-content",
            );

            if (report) {
              report.style.color = "#111827";
              report.style.backgroundColor = "#ffffff";
            }

            clonedDocument.querySelectorAll("*").forEach((element) => {
              element.style.color = "#111827";
              element.style.borderColor = "#e5e7eb";
            });
          },
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
        pagebreak: {
          mode: ["css", "legacy"],
        },
        enableLinks: true,
      };

      await html2pdf().set(options).from(element).save();
    } catch (error) {
      console.error("PDF export error:", error);
      alert(error.message || "Could not generate PDF.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <FileDown size={17} />
      {loading ? "Generating PDF..." : "Download PDF"}
    </button>
  );
}
