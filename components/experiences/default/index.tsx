"use client";

import Hero from "./Hero";
import Experience from "./Experience";
import Projects from "./Projects";
import DefaultGithubActivity from "./GithubActivity";
import Education from "./Education";
import Skills from "./Skills";
import Contact from "./Contact";
import PlankieMascot from "./PlankieMascot";

export default function DefaultExperienceLayout() {
  return (
    <div className="w-full">
      <Hero />
      <Projects />
      <DefaultGithubActivity />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <PlankieMascot />
    </div>
  );
}
