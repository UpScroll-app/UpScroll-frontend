import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AuthContainer from "./pages/auth/AuthContainer";
import FactStation from "./pages/FactStation";
import MemoryGame from "./pages/games/MemoryGame";
import Sudoku from "./pages/games/Sudoku";
import WordSearch from "./pages/games/WordSearch";
import FlipFlop from "./pages/games/FlipFlop";
import CreativeThinking from "./pages/creativeStation/CreativeThinking";
import CaptionWriting from "./pages/creativeStation/Caption";
import MindSpeak from "./pages/creativeStation/ThinkAloud";
import Journal from "./pages/creativeStation/Journaling";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/ScrollToTop";
import OurStory from "./pages/OurStory";
import OurTeam from "./pages/OurTeam";
import Dashboard from "./pages/Dashboard";
import TermsOfService from "./pages/legal/TermsOfService";
import PrivacyPolicy from "./pages/legal/PrivacyPolicy";

function App() {
  return (
    <Router>
      <div className="min-h-screen w-full bg-linear-to-b from-slate-50 via-slate-100/70 to-slate-50 dark:from-[#090a15] dark:via-[#0f1122] dark:to-[#080914] text-zinc-800 dark:text-zinc-100 transition-all duration-500 selection:bg-blue-500/30 selection:text-white">
        <ScrollToTop />
        <Navbar />
        <main className="w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/signup"
              element={<AuthContainer initialView="signup" />}
            />
            <Route
              path="/login"
              element={<AuthContainer initialView="login" />}
            />
            <Route path="/activities/fact-station" element={<FactStation />} />
            <Route path="/activities/logic" element={<MemoryGame />} />
            <Route path="/activities/logic/sudoku" element={<Sudoku />} />
            <Route
              path="/activities/logic/word-search"
              element={<WordSearch />}
            />
            <Route path="/activities/logic/flip-flop" element={<FlipFlop />} />
            <Route path="/activities/creative" element={<CreativeThinking />} />
            <Route
              path="/activities/creative/caption"
              element={<CaptionWriting />}
            />
            <Route
              path="/activities/creative/thinkaloud"
              element={<MindSpeak />}
            />
            <Route path="/activities/creative/journal" element={<Journal />} />
            <Route path="/StorySection" element={<OurStory />} />
            <Route path="/TeamSection" element={<OurTeam />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
