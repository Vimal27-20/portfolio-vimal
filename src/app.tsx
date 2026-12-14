import { Routes, Route, Navigate } from "react-router-dom";
import ScrollManager from "./components/scrollmanager";
import Nav from "./components/g/nav";
import Home from "./components/g/home";
import Footer from "./components/g/footer";
import { useEffect } from "react";
import CaseStudyRoute, { preloadCaseStudies } from "./pages/casestudy";
import Pointer from "./components/pointer";
import "./styles/nothing.css";
import "./styles/glass.css";
import "./styles/granite.css";

export default function App() {
  /* fetch the case-study chunks once the first screen has settled */
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    idle(preloadCaseStudies);
  }, []);

  return (
    <>
      <ScrollManager />
      <Pointer />
      <Nav />

      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudyRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
