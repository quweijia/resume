import { ThemeProvider } from "./components/ThemeContext";
import { CursorGlow } from "./components/CursorGlow";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Portfolio } from "./components/Portfolio";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <ThemeProvider>
      <div
        className="min-h-screen"
        style={{
          background: "var(--bg, #05050a)",
          color: "#f0f4f8",
          msOverflowStyle: "none" /* IE 和 Edge */,
          scrollbarWidth: "none" /* Firefox */,
        }}
      >
        {/* Custom cursor — desktop only */}
        <div className="hidden md:block">
          <CursorGlow />
        </div>
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Projects />
          <Portfolio />
          <Education />
          <Contact />
        </main>
      </div>
    </ThemeProvider>
  );
}
