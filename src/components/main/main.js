import { useState, useEffect } from "react";
import "./main.css";
import Navbar from "../navbar/navbar";
import Toggle from "../toggle/toggle";
import About from "../about/about"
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
      <About></About>
    </div>
  );
}

export default App;