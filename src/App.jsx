import { Outlet } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Footer from "./components/Footer";

import { useEffect, useState } from "react";
import Projects from "./pages/Projects";
import SkillDisplay from "./components/SkillDIsplay";

function App() {
  const [bounceClass, setBounceClass] = useState("animate-bounce")

  useEffect(()=> {
    const timeout = setTimeout(()=> setBounceClass(""), 1500)
    return () => clearTimeout(timeout)
  }, [])
  return (
    <>
      <Navbar />
      <main className={`min-h-screen max-w-screen-lg mx-auto px-4 py-6 font-primary w3-animate-left  `}>
        <Outlet>
        </Outlet>
        {/* <Projects></Projects> */}
      </main>
      <footer><Footer></Footer></footer>
    </>
  );
}

export default App;
