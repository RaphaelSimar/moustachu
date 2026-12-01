// components/faq-accordion.tsx
"use client";

import { ChevronDown, CircleHelp } from "lucide-react";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { useState } from "react";
import type { PortableTextBlock } from "sanity";

export type FaqItem = {
  _id: string;
  question: string | null;
  answer: PortableTextBlock[] | null;
  iconUrl: string | null;
};

const answerComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-1 pl-5">{children}</ul>
    ),
  },
  marks: {
    underline: ({ children }) => <span className="underline">{children}</span>,
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const isExternal = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
          className="font-medium text-primary-500 underline underline-offset-2 hover:text-primary-600"
        >
          {children}
        </a>
      );
    },
  },
};

type FaqAccordionProps = {
  items: FaqItem[];
  defaultOpenFirst?: boolean;
};

export function FaqAccordion({
  items,
  defaultOpenFirst = false,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst ? (items[0]?._id ?? null) : null,
  );

  return (
    <ul className="w-full divide-y divide-slate-200">
      {items.map((item) => {
        const isOpen = openId === item._id;
        const panelId = `faq-panel-${item._id}`;

        return (
          <li key={item._id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item._id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className={`flex w-full cursor-pointer items-center gap-4 rounded-lg px-3 py-5 text-left transition-colors duration-300 ${
                isOpen ? "bg-slate-100" : "hover:bg-slate-50"
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
                {item.iconUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.iconUrl} alt="" className="h-5 w-5" />
                ) : (
                  <CircleHelp className="h-5 w-5 text-primary-700" />
                )}
              </span>

              <span className="flex-1 text-lg font-medium text-primary-700 md:text-xl">
                {item.question}
              </span>

              <ChevronDown
                className={`h-6 w-6 shrink-0 mr-3 text-primary-700 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              id={panelId}
              className={`grid transition-all duration-300 ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-3 py-5 pl-[52px] text-base leading-snug text-slate-600">
                  {item.answer && (
                    <PortableText
                      value={item.answer}
                      components={answerComponents}
                    />
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
