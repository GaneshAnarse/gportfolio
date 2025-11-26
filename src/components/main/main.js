import { useState } from "react";
import Navbar from "../navbar/navbar";
import Toggle from "../toggle/toggle";
import "./main.css";

function App() {
  const [isDark, setIsDark] = useState(true);
  return (
    <div className="main" data-theme={isDark ? "dark" : "light"}>
      <div className="header">
        <Navbar />
        <Toggle isCheck={isDark} handleChange={() => setIsDark(!isDark)} />
      </div>
    </div>
  );
}

export default App;