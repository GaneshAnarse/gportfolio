import { useState, useEffect } from "react";
import "./main.css";
import Navbar from "../navbar/navbar";
import Toggle from "../toggle/toggle";
import Hero from "../hero/hero";
import About from "../about/about"
import Skills from "../skills/skills"
import { getItem, setItem } from "../../utils/localStorage"

function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = getItem('isDark');
    return Boolean(savedTheme) || false
  });

  useEffect(() => {
    setItem('isDark', isDark)
  }, [isDark])

  return (
    <div className="main" data-theme={isDark ? "dark" : "light"}>
      <Navbar>
        <Toggle isChecked={isDark} handleChange={() => setIsDark(!isDark)} />
      </Navbar>
      <Hero></Hero>
      <About></About>
      <Skills></Skills>
    </div>
  );
}

export default App;