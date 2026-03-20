import { useState, useCallback } from "react";
import { STEPS } from "./data/steps";
import { CirclePack } from "./components/CirclePack";
import { ScrollSection } from "./components/ScrollSection";
import "./App.css";

export default function App() {
  const [activeStep, setActiveStep] = useState(0);

  const handleStepEnter = useCallback((index) => {
    setActiveStep(index);
  }, []);

  return (
    <div className="scrollytelling">
      <div className="scroll-column">
        {STEPS.map((step, i) => (
          <ScrollSection
            key={step.id}
            index={i}
            step={step}
            onStepEnter={handleStepEnter}
          />
        ))}
      </div>
      <div className="sticky-column">
        <CirclePack step={STEPS[activeStep]} />
      </div>
    </div>
  );
}
