import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    question: "What is Neuron OS ?",
    answer:
      "Neuron OS is your second brain with all-in-one Notion system that centralizes tasks, projects, notes, resources, and everything in between. It eliminates information scattered across multiple tools by providing a unified workspace for all your organizational needs.",
  },
  {
    question: "How does Neuron OS help me stay organized?",
    answer:
      "Fragment OS brings together tasks, projects, notes, and resources in one seamless system. Instead of juggling multiple apps and platforms, you get a single source of truth where everything is connected, searchable, and accessible whenever you need it.",
  },
  {
    question: "Can I use Neuron OS for both personal and work projects?",
    answer:
      "Fragment OS is designed to be flexible for all your needs—whether you're managing personal goals, work projects, creative endeavors, or team collaborations. You can organize everything in one place with customizable workspaces.",
  },
  {
    question: "Is Neuron OS compatible with my existing tools?",
    answer:
      "Fragment OS integrates seamlessly with your favorite productivity tools and services. You can import data, sync information, and connect your existing workflows to create a unified workspace without losing any of your current work.",
  },
];

export function FAQPage() {
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="font-[font1] text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-balance">
            FAQ
          </h1>
          <p className="text-base sm:text-lg text-[#8B8B8B] text-muted-foreground">
            Frequently Asked Questions
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isExpanded={expandedIndex === index}
              onToggle={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </main>
    </div>
  );
}

function FAQItem({ question, answer, isExpanded, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="w-full text-left p-4 sm:p-6 rounded-lg bg-card hover:bg-card/80 transition-all duration-200 group"
    >
      <div className="flex flex-row sm:items-center justify-between gap-2 sm:gap-4">
        <h3 className="text-sm sm:text-[16px] font-semibold font-[font1] leading-relaxed text-foreground">
          {question}
        </h3>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </div>
      {isExpanded && (
        <p className="mt-2 sm:mt-3 text-sm sm:text-[14px] font-[font1] text-muted-foreground leading-relaxed animate-in fade-in duration-200">
          {answer}
        </p>
      )}
    </button>
  );
}
