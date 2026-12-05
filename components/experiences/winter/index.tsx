"use client";

import Hero from "./Hero";
import Projects from "./Projects";
import GithubActivity from "./GithubActivity";
import Experience from "./Experience";
import Education from "./Education";
import Skills from "./Skills";
import Contact from "./Contact";

export default function WinterExperience() {
  return (
    <div className="w-full">
      <Hero />
      <Projects />
      <GithubActivity />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </div>
  );
}
