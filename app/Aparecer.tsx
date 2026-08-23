"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  retraso?: number;
  className?: string;
};

export default function Aparecer({ children, retraso = 0, className }: Props) {
  const nodo = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const elemento = nodo.current;
    if (!elemento) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setVisible(true);
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      ref={nodo}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(22px)",
        transition: `opacity 900ms cubic-bezier(0.22, 0.8, 0.3, 1) ${retraso}ms, transform 900ms cubic-bezier(0.22, 0.8, 0.3, 1) ${retraso}ms`,
      }}
    >
      {children}
    </div>
  );
}
