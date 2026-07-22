"use client";

import React from "react";
import { Circle, CircleDashed } from "lucide-react";

interface TimelineItemData {
  title: string;
  year: string;
  items: string[];
  isActive?: boolean;
  isDashed?: boolean;
  isLast?: boolean;
}

const timelineData: TimelineItemData[] = [
  {
    title: "Intermediate Software Engineer at Viral Nation",
    year: "Aug 2024 - Present",
    items: [
      "Led migration of Viral Nation’s core platform from React, GraphQL, Typescript to SvelteKit, Fastify, PostgreSQL, achieving 75-85% feature parity in 4-5 months and 100% cut-over within 3 months for 350+ employees and high-value brand clients.",
      "Delivered scalable full-stack solutions for internal and client-facing dashboards, integrating 50+ frontend modules with backend services and improving load times by 30%, reliability, and accessibility standards.",
      "Engineered robust APIs and modular services to support multi-tenant workflows, reducing maintenance overhead by 20% and ensuring real-time insights for multi-million-dollar marketing campaigns.",
      "Implemented strict testing processes, including local testing, product team validation, and PR reviews, ensuring zero downtime for revenue-critical dashboards and preserving brand reputation.",
      "Designed and deployed reusable, testable and efficient code leveraging TDD, automated unit tests (100+ tests), and performance optimization practices.",
      "Collaborated across Product, Engineering, DevOps, and AI/Data Science teams to deliver 10+ new features, scaling 5 core components, and improving system reliability.",
      "Contributed to platform modernization, improving maintainability, reducing legacy technical debt by 40%, and ensuring long-term scalability of internal and client–facing applications",
    ],
    isActive: true,
  },
  {
    title: "Software Engineer at Viral Nation",
    year: "Mar 2023 - Aug 2024",
    items: [
      "Enhanced and improved GraphQL API integrations in Viral Nation's frontend web app, reducing data fetching time by 40% using Apollo GraphQL best practices.",
      "Improved client load times by leveraging the caching mechanism of Apollo GraphQL, decreasing UI load times by 60%.",
      "Integrated GraphQL Codegen, increasing developer productivity by 30% through better intellisense and reducing API integration errors by 20%.",
      "Applied Apollo GraphQL library’s optimistic update mechanism to speed up CRUD operations on web applications by 80%.",
      "Developed highly optimized Datagrid Tables and Charts to visualize creator performance metrics, resulting in a 50% faster data load time and improving user engagement.",
      "Learned skills like GraphQL, Caching, React Optimization.",
    ],
    isDashed: true,
  },
  {
    title: "Teaching Assistant at BrainStation",
    year: "Apr 2023 - Nov 2024",
    items: [
      "Assisted in delivering the part-time Software Engineering Bootcamp, supporting live class sessions, student support, and grading.",
      "Provided learning studio management, helping students with deliverables, troubleshooting coding issues, and ensuring understanding of key concepts.",
      "Supported student comprehension through active classroom engagement, Slack-based Q&A, and personalized assistance during class activities.",
      "Reviewed and provided feedback on student deliverables, collaborating with the Lead Instructor and Program Manager to track student progress and challenges.",
      "Developed skills like student support, learning management, Slack collaboration, community engagement, and team coordination.",
    ],
    isDashed: true,
  },
];

const TimelineItem: React.FC<TimelineItemData> = ({
  title,
  year,
  items,
  isActive,
  isDashed,
  isLast,
}) => {
  return (
    <div className="relative flex">
      {/* Timeline line */}
      <div className="flex flex-col items-center mr-6">
        {/* Bullet point */}
        <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-background bg-primary/10 relative z-10">
          {isDashed ? (
            <CircleDashed
              size={24}
              className="text-muted-foreground"
              strokeWidth={2}
            />
          ) : (
            <Circle
              size={24}
              className={
                isActive
                  ? "text-violet-500 fill-current"
                  : "text-primary fill-current"
              }
              strokeWidth={2}
            />
          )}
        </div>

        {/* Connecting line */}
        {!isLast && (
          <div
            className={`w-0.5 h-20 mt-2 ${
              isDashed
                ? "border-l-2 border-dashed border-muted-foreground/30"
                : "bg-violet-500/30"
            }`}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-12">
        <h3 className="text-lg font-semibold text-foreground mb-3">{title}</h3>

        {items.length > 0 && (
          <div className="space-y-2 mb-4">
            {items.map((item, itemIndex) => (
              <div key={itemIndex} className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 mt-2 mr-3 flex-shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-muted-foreground/70 font-medium">{year}</p>
      </div>
    </div>
  );
};

export default function Timeline() {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 py-8">
      <h1 className="text-4xl font-bold mb-8">Timeline</h1>

      <div className="relative">
        {timelineData.map((item, index) => (
          <TimelineItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
}
