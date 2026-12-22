import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import { steps, hindi } from "./data";
import BrandMark from "./BrandMark";

const symbols = [
  "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6M7 10h6M10 7v6",
  "M3 4h18v16H3ZM3 9h18M8 2v4M16 2v4M8 14l3 3 5-5",
  "M3 3l14 4 2 8-4 4-8-2ZM3 3l8 8M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM14 20l6-6 2 2-6 6Z",
  "M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18",
  "M7 13Q12 2 22 2q0 10-11 15ZM9 9H5l-3 4h5M15 15v4l-4 3v-5M6 18l-3 3M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z",
  "M2 17l7-7 5 5 8-10M15 5h7v7M3 21h18",
];

function SymbolIcon({ index }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={symbols[index]} />
    </svg>
  );
}

export default function Process({ hi }) {
  const section = useRef(null);
  const [current, setCurrent] = useState(-1);
  const y = useMotionValue(`-${50 / steps.length}%`);

  useEffect(() => {
    const track = section.current;
    const frame = track.firstElementChild;
    function update() {
      const distance = track.offsetHeight - frame.offsetHeight;
      const offset = -track.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, offset / distance));
      const step = progress * steps.length;
      // Keep the first and last cards centered for half a step.
      const center = Math.max(.5, Math.min(steps.length - .5, step));
      y.set(`-${100 * center / steps.length}%`);
      setCurrent(offset <= 1 ? -1 : Math.min(steps.length - 1, Math.floor(step)));
    }
    const observer = new ResizeObserver(update);
    observer.observe(track);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive:true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [y]);

  return (
    <section id="process" ref={section} style={{ "--count": steps.length }}>
      <div className="process-frame">
        <div className="process-intro">
          <div className="eyebrow">03 / {hi ? hindi.nav.process : "Process"}</div>
          <h2>{hi ? <>प्रोजेक्ट कैसे <span>आगे बढ़ता है</span></> : <>How a project <span>runs</span></>}</h2>
          <div className="stage-art" aria-hidden="true">
            <div className="orbit" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div className="stage-icon" key={current}
                initial={{ scale:.7, rotate:-15 }} animate={{ scale:1, rotate:0 }}
                exit={{ scale:.7, rotate:15 }} transition={{ duration:.16 }}>
                {current < 0
                  ? <BrandMark id="process-mark" className="on-photo" />
                  : <SymbolIcon index={current} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="step-window">
          <motion.ol className="steps" style={{ y }}>
            {(hi ? hindi.steps : steps).map(([name, text], i) => (
              <li key={name} className={i === current ? "current" : i < current ? "past" : ""}>
                <span className="milestone" aria-hidden="true">0{i+1}</span>
                <div className="step-card">
                  <div className="step-icon"><SymbolIcon index={i} /></div>
                  <div><h3>{name}</h3><p>{text}</p></div>
                </div>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}




