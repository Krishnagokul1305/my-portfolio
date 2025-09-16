"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "locomotive-scroll/dist/locomotive-scroll.css";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }) {
  useEffect(() => {
    let locoScroll;

    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;

      const scrollEl = document.querySelector("#scroll-container");

      locoScroll = new LocomotiveScroll({
        el: scrollEl,
        smooth: true,
        lerp: 0.1,
        multiplier: 1,
      });

      locoScroll.on("scroll", ScrollTrigger.update);

      ScrollTrigger.scrollerProxy(scrollEl, {
        scrollTop(value) {
          return arguments.length
            ? locoScroll.scrollTo(value, 0, 0)
            : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight,
          };
        },
        pinType: scrollEl.style.transform ? "transform" : "fixed",
      });

      ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
      ScrollTrigger.refresh();
    })();

    return () => {
      if (locoScroll) locoScroll.destroy();
      ScrollTrigger.kill();
    };
  }, []);

  return (
    <div id="scroll-container" data-scroll-container>
      {children}
    </div>
  );
}
