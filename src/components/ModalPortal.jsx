import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function ModalPortal({ children }) {
  useEffect(() => {
    const root = document.body;
    return () => {
      root.style.removeProperty("overflow");
    };
  }, []);

  return createPortal(children, document.body);
}
