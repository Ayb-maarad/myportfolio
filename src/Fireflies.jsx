import React, { useState } from "react";
import "./fireflies.css";

function random(min, max) {
  return min + Math.random() * (max - min);
}

function particle() {
  return {
    "--size": random(2, 4.5) + "px",
    "--x": random(0, 100) + "vw",
    "--y": random(0, 100) + "vh",
    "--across": random(13, 30) + "s",
    "--vertical": random(10, 24) + "s",
    "--pulse": random(4, 9) + "s",
    "--phase": -random(0, 120) + "s",
  };
}

export default function Fireflies() {
  const [particles] = useState(() => Array.from({ length: 12 }, particle));
  return (
    <div className="fireflies" aria-hidden="true">
      {particles.map((style, index) => (
        <i key={index} style={style} />
      ))}
    </div>
  );
}
