import { useRef, useEffect } from "react";
import { useInView } from "motion/react";

export function ScrollSection({ index, step, onStepEnter, children }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  useEffect(() => {
    if (isInView) onStepEnter(index);
  }, [isInView, index, onStepEnter]);

  return (
    <section ref={ref} className="step">
      <h2>{step.title}</h2>
      {step.text.split("\n\n").map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      {children}
    </section>
  );
}
