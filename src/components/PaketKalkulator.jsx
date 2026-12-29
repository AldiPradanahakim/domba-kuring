import { useCallback, useRef, useState } from "react";
import Packages from "./Packages.jsx";
import Calculator from "./Calculator.jsx";

export default function PaketKalkulator() {
  const [preset, setPreset] = useState(null);
  const [presetToken, setPresetToken] = useState(0);
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const handleSelectPackage = useCallback((pkg) => {
    setPreset(pkg.calculator);
    setPresetToken((value) => value + 1);
    window.requestAnimationFrame(() => {
      document.getElementById("kalkulator")?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    });
  }, [prefersReduced]);

  return (
    <>
      <Packages onSelectPackage={handleSelectPackage} />
      <Calculator preset={preset} presetToken={presetToken} />
    </>
  );
}
