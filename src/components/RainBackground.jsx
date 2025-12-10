import { useEffect } from "react";
import "../components/Rain.css";

export default function RainBackground() {
  useEffect(() => {
    const container = document.querySelector(".rain");

    const quantidade = 80;

    for (let i = 0; i < quantidade; i++) {
      const drop = document.createElement("span");

      const size = Math.random() * 40 + 25;
      const rotationStart = Math.random() * 360;
      const rotationDir = Math.random() < 0.5 ? -1 : 1;
      const rotationSpeed = Math.random() * 200 + 80;

      const duration = Math.random() * 4 + 5;
      const delay = Math.random() * 5;

      drop.className = "drop";
      drop.style.width = `${size}px`;
      drop.style.height = `${size}px`;
      drop.style.left = Math.random() * 100 + "vw";

      drop.style.animationDuration = `${duration}s`;
      drop.style.animationDelay = `${delay}s`;

      drop.style.setProperty("--rot-start", `${rotationStart}deg`);
      drop.style.setProperty(
        "--rot-delta",
        `${rotationDir * rotationSpeed}deg`
      );

      const depth = Math.random();
      drop.style.opacity = `${0.3 + depth * 0.6}`;
      drop.style.filter = `blur(${1.5 - depth * 1.2}px)`;

      container.appendChild(drop);
    }

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return <div className="rain" />;
}
