import React, { useEffect, useRef } from "react";
import "./cursor.css";

export default function CursorHalo() {
  const halo = useRef(null);

  useEffect(() => {
    const element = halo.current;
    function hide() {
      element.hidden = true;
    }
    function follow(event) {
      if (event.pointerType !== "mouse") return hide();
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      element.hidden = false;
    }

    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", follow);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return <div className="cursor-halo" ref={halo} hidden aria-hidden="true" />;
}
