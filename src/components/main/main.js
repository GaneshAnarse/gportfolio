import { useState } from "react";
import Navbar from "../navbar/navbar";
import Toggle from "../toggle/toggle";
import "./main.css";

function App() {
  const [isDark, setIsDark] = useState(false);
  return (
    <div className="main" data-theme={isDark ? "dark" : "light"}>
      <Navbar>
        <Toggle isCheck={isDark} handleChange={() => setIsDark(!isDark)} />
      </Navbar>
    </div>
  );
}

export default App;