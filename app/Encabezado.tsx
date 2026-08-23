"use client";

import { useEffect, useState } from "react";
import estilos from "./encabezado.module.css";

const enlaces = [
  { href: "#servicios", texto: "Servicios" },
  { href: "#orientacion", texto: "Orientación" },
  { href: "#centro", texto: "El centro" },
  { href: "#contacto", texto: "Contacto" },
];

export default function Encabezado() {
  const [compacto, setCompacto] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const alScrollear = () => setCompacto(window.scrollY > 40);
    alScrollear();
    window.addEventListener("scroll", alScrollear, { passive: true });
    return () => window.removeEventListener("scroll", alScrollear);
  }, []);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <header className={`${estilos.barra} ${compacto ? estilos.compacta : ""}`}>
      <div className={`contenedor ${estilos.fila}`}>
        <a href="#inicio" className={estilos.marca} onClick={() => setAbierto(false)}>
          <span className={estilos.simbolo} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M20 4c0 8.5-4.6 13-11 13H5c0-8.4 4.6-13 11-13h4Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className={estilos.nombre}>Sattva</span>
        </a>

        <nav className={estilos.navegacion} aria-label="Principal">
          {enlaces.map((enlace) => (
            <a key={enlace.href} href={enlace.href} className={estilos.enlace}>
              {enlace.texto}
            </a>
          ))}
        </nav>

        <div className={estilos.derecha}>
          <a href="#orientacion" className={estilos.boton}>
            Reservar
          </a>
          <button
            type="button"
            className={estilos.hamburguesa}
            onClick={() => setAbierto((valor) => !valor)}
            aria-expanded={abierto}
            aria-label={abierto ? "Cerrar el menú" : "Abrir el menú"}
          >
            <span className={abierto ? estilos.rayaUnoAbierta : estilos.rayaUno} />
            <span className={abierto ? estilos.rayaDosAbierta : estilos.rayaDos} />
          </button>
        </div>
      </div>

      <div className={`${estilos.panel} ${abierto ? estilos.panelAbierto : ""}`}>
        {enlaces.map((enlace, indice) => (
          <a
            key={enlace.href}
            href={enlace.href}
            className={estilos.enlacePanel}
            style={{ transitionDelay: `${abierto ? 90 + indice * 60 : 0}ms` }}
            onClick={() => setAbierto(false)}
          >
            {enlace.texto}
          </a>
        ))}
        <a href="#orientacion" className={estilos.botonPanel} onClick={() => setAbierto(false)}>
          Reservar una consulta
        </a>
      </div>
    </header>
  );
}
