"use client";
import { useCallback, useState } from "react";
import About from "./About";
import ComingSoon from "./ComingSoon";
import Contact from "./Contact";
import Direction from "./Direction";
import Footer from "./Footer";
import Hero from "./Hero";
import Journey from "./Journey";
import LatestNews from "./LatestNews";
import type { Post } from "@/lib/posts";
import Navbar from "./Navbar";
import Principles from "./Principles";
import Projects from "./Projects";
import SoundToggle from "./SoundToggle";
import Team from "./Team";
import WelcomeIntro from "./WelcomeIntro";

export default function Experience({ posts }: { posts: Post[] }) {
  const [ready, setReady] = useState(false);
  const onReveal = useCallback(() => setReady(true), []);
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <WelcomeIntro onReveal={onReveal} />
      <SoundToggle />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Direction />
        <Principles />
        <Journey />
        <Team />
        <Projects />
        <LatestNews posts={posts} />
        <ComingSoon />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
