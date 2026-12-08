
"use client";

import { useMemo, useState } from "react";
import { List, ChevronDown, ChevronRight } from "lucide-react";

function createSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function TableOfContents({ content }) {
  const [isOpen, setIsOpen] = useState(true);

  const headings = useMemo(() => {
    const lines = (content || "").split("\n");
    const usedSlugs = new Set();

    return lines
      .filter((line) => /^#{1,3}\s+/.test(line))
      .map((line) => {
        const match = line.match(/^(#{1,3})\s+(.+)$/);
        const level = match[1].length;
        const title = match[2].replace(/\*\*/g, "").trim();

        let slug = createSlug(title);
        let uniqueSlug = slug;
        let count = 1;

        while (usedSlugs.has(uniqueSlug)) {
          uniqueSlug = `${slug}-${count++}`;
        }

        usedSlugs.add(uniqueSlug);

        return { title, level, slug: uniqueSlug };
      });
  }, [content]);

  if (headings.length === 0) return null;

  return (
    <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
          <List size={19} className="text-purple-600" />
          Table of Contents
          <span className="text-sm font-normal text-gray-400">
            ({headings.length})
          </span>
        </span>

        {isOpen ? (
          <ChevronDown size={19} />
        ) : (
          <ChevronRight size={19} />
        )}
      </button>

      {isOpen && (
        <nav className="mt-4 space-y-2 border-l-2 border-purple-100 pl-4 dark:border-purple-900">
          {headings.map((heading, index) => (
            <a
              key={`${heading.slug}-${index}`}
              href={`#${heading.slug}`}
              className="block text-sm text-gray-600 transition hover:text-purple-700 dark:text-gray-300 dark:hover:text-purple-400"
              style={{
                paddingLeft: `${(heading.level - 1) * 16}px`,
              }}
            >
              {heading.title}
            </a>
          ))}
        </nav>
      )}
    </section>
  );
}
