"use client";

import React from "react";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "./ui/badge";


interface ProjectLink {
  link: string;
  id: number;
}

interface ProjectProps {
  id: number;
  title: string;
  description: string;
  links?: ProjectLink[];
  stack?: string[];
  image?: string;
}

const Project: React.FC<ProjectProps> = ({
  title,
  description,
  links,
  stack,
}) => {
  return (
    <Card className="group transition-all duration-300 hover:scale-[1.01] hover:shadow-lg border">
      <CardContent className="p-6">
        <div className="flex flex-col space-y-4">
          {/* Header with title and links */}
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-bold text-foreground leading-tight">
              {title}
            </h3>
            <div className="flex items-center space-x-2 ml-4">
              {links?.map((link) => (
                <Link
                  key={link.id}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={
                    link.link.includes("github")
                      ? "View on GitHub"
                      : "View project"
                  }
                >
                  {link.link.includes("github") ? (
                    <Github size={20} />
                  ) : (
                    <ExternalLink size={20} />
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>

          {/* Divider and Stack */}
          <div className="space-y-3">
            <hr className="border-border" />
            <div className="flex flex-wrap gap-2">
              {stack?.map((item) => (
                <Badge key={item} variant="outline" className="text-xs">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Project;
