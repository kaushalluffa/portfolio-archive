"use client";

import dynamic from "next/dynamic";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Linkedin } from "lucide-react";

const GitHubCalendar = dynamic(() => import("react-github-calendar"), {
  ssr: false,
});

const socialMediaIcons = [
  {
    Icon: SiGithub,
    url: "https://www.github.com/kaushalluffa",
    label: "GitHub",
    color: "#181717", // GitHub color
  },
  {
    Icon: Linkedin,
    url: "https://www.linkedin.com/in/kaushalluffa",
    label: "LinkedIn",
    color: "#0077B5", // LinkedIn color
  },
];

export default function About() {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-12 py-8">
      <section>
        <h1 className="text-4xl font-bold mb-6">About</h1>
        <p className="font-medium mt-2">
          <strong>Kaushal Luffa</strong>.
        </p>
        <p className="font-medium mt-5">
          I&apos;m a software engineer from Ontario, Canada.
        </p>
        <p className="font-medium mt-5">
          Full-stack software engineer with 2.5+ years of professional experience architecting, developing, and maintaining high-availability, data-driven applications. Graduate of Brainstation’s Software Engineering program with hands-on project training in modern web technologies. Experienced in delivering scalable, production-ready systems that power core business operations and client-facing platforms for enterprise brands.
        </p>
        <p className="font-medium my-5">
          Currently, I&apos;m working as an Intermediate Software Engineer at{" "}
          <a
            href="https://viralnation.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline font-semibold"
          >
            <strong>Viral Nation</strong>
          </a>
          .
        </p>
        <p className="font-medium mt-5">
          I enjoy reading, going to live music events, playing video games,
          watching TV series, and hanging out with my friends.
        </p>
        <p className="font-medium mt-5">
          Find out more about me{" "}
          <a
            href="https://linkedin.com/in/kaushalluffa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline font-semibold"
          >
            <strong>by visiting this page</strong>
          </a>
          .
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-6">Contact Me</h2>
        <div className="flex gap-6">
          {socialMediaIcons.map(({ Icon, url, label, color }) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="hover:scale-110 transition-transform bg-white rounded-full p-2"
            >
              <Icon color={color} size={32} />
            </a>
          ))}
        </div>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-6">My Github Stats</h3>
        <div className="overflow-x-auto">
          <GitHubCalendar
            username="kaushalluffa"
            year="last"
            style={{ maxWidth: "960px" }}
          />
        </div>
      </section>
    </div>
  );
}
