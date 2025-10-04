import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("purple");

  const toggleColor = (newColor) => {
    if (color !== newColor) {
      setColor(newColor);
    } else {
      setColor("purple");
    }
  };

  return (
    <div className="container" style={{ backgroundColor: color }}>
      <h1>Tap to change the Color</h1>

      <div
        className="red"
        onClick={() => toggleColor("red")}
        style={{ backgroundColor: "red" }}></div>

      <div
        className="blue"
        onClick={() => toggleColor("blue")}
        style={{ backgroundColor: "blue" }}></div>

      <div
        className="green"
        onClick={() => toggleColor("green")}
        style={{ backgroundColor: "green" }}></div>

      <div
        className="yellow"
        onClick={() => toggleColor("yellow")}
        style={{ backgroundColor: "yellow" }}></div>
    </div>
  );
}

export default App;
