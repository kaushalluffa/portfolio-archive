"use client";

import {
  SiCss,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiSass,
  SiStyledcomponents,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center gap-10">
      <h1 className="text-4xl font-bold mb-6">Hello 🤙</h1>
      <div className="w-full max-w-xl flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p>
            I&apos;m Kaushal and I am a software developer based in Ontario,
            Canada.
          </p>
          <p>
            I love to{" "}
            <a
              href="https://github.com/kaushalluffa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline font-semibold"
            >
              build things
            </a>{" "}
            with JavaScript and learn new technologies.
          </p>
          <p className="mt-2">
            Find out{" "}
            <Link
              href="/about"
              className="text-primary underline font-semibold"
            >
              more
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-col gap-4 mt-10">
          <h2 className="text-2xl font-semibold">
            Tech Stack (but not limited to)
          </h2>
          <div className="bg-muted/50 rounded-lg p-6">
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="https://developer.mozilla.org/en-US/docs/Glossary/HTML5"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiHtml5 color="#E34F26" size={70} />
              </a>
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/CSS"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiCss color="#1572B6" size={70} />
              </a>
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiJavascript color="#F7DF1E" size={70} />
              </a>
              <a
                href="https://www.typescriptlang.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiTypescript color="#3178C6" size={70} />
              </a>
              <a
                href="https://reactjs.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiReact color="#61DAFB" size={70} />
              </a>
              <a
                href="https://nextjs.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiNextdotjs color="#000000" size={70} />
              </a>
              <a
                href="https://sass-lang.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiSass color="#CC6699" size={70} />
              </a>
              <a
                href="https://styled-components.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiStyledcomponents color="#DB7093" size={70} />
              </a>
              <a
                href="https://tailwindcss.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiTailwindcss color="#06B6D4" size={70} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
