import { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <h1>دلعونة</h1>
      <audio controls>
        <source src="/OudLicks_C_Rast_01.wav" type="audio/wav" />
        Your browser does not support the audio element.
      </audio>
      <br />
      <button>انتاج</button>
    </div>
  );
}
