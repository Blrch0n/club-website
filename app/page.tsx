"use client";

import Top from "./top/page";
import About from "./about/page";
import Project from "./project/page";
import Member from "./member/page";
import Recruit from "./recruit/page";
import News from "./recruit/page";
import Contact from "./contact/page";
import LanguageChoiseDialog from "../components/header/header-dialog";
export default function Home() {
  return (
    <>
      <Top />
      <About />
      <Project />
      <Member />
      <Recruit />
      <News />
      <Contact />
    </>
  );
}
