"use client";
import { useCallback, useState } from "react";
import About from "./About";
import BackgroundFX from "./BackgroundFX";
import ComingSoon from "./ComingSoon";
import Contact from "./Contact";
import CursorGlow from "./CursorGlow";
import Direction from "./Direction";
import Footer from "./Footer";
import Hero from "./Hero";
import Journey from "./Journey";
import Marquee from "./Marquee";
import Navbar from "./Navbar";
import Philosophy from "./Philosophy";
import Projects from "./Projects";
import SmoothScroll from "./SmoothScroll";
import Team from "./Team";
import Vision from "./Vision";
import WelcomeIntro from "./WelcomeIntro";

export default function Experience() {
  const [ready, setReady] = useState(false);
  const onReveal = useCallback(() => setReady(true), []);
  return (
    <>
      <SmoothScroll />
      <BackgroundFX />
      <CursorGlow />
      <div className="grain" aria-hidden="true" />
      <WelcomeIntro onReveal={onReveal} />
      <Navbar ready={ready} />
      <main className="relative z-10">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Vision />
        <Direction />
        <Projects />
        <Philosophy />
        <Journey />
        <Team />
        <ComingSoon />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
