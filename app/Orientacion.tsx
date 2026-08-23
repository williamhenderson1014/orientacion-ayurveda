"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { consentimiento, preguntas, servicios } from "@/lib/contenido";
import { calcular, mensajeWhatsapp, referenciaDe, registro, Respuestas } from "@/lib/motor";
import { Chat, Flecha, Lista, Tilde } from "./icons";
import estilos from "./orientacion.module.css";

type Modo = "formulario" | "conversacion";
type Turno = { autor: "centro" | "persona"; texto: string; clave: string };

export default function Orientacion() {
  const [modo, setModo] = useState<Modo>("formulario");
  const [paso, setPaso] = useState(0);
  const [respuestas, setRespuestas] = useState<Respuestas>({});
  const [acepta, setAcepta] = useState(false);
  const [salida, setSalida] = useState<"ninguna" | "whatsapp" | "reserva">("ninguna");
  const [escribiendo, setEscribiendo] = useState(false);
  const hilo = useRef<HTMLDivElement>(null);

  const terminado = paso >= preguntas.length;
  const resultado = useMemo(() => calcular(respuestas), [respuestas]);
  const preguntaActual = preguntas[Math.min(paso, preguntas.length - 1)];

  const turnos: Turno[] = useMemo(() => {
    const lista: Turno[] = [
      { autor: "centro", texto: "Hola. Te hago seis preguntas cortas y te digo por dónde empezar.", clave: "saludo" },
    ];
    preguntas.forEach((pregunta, indice) => {
      if (indice > paso) return;
      lista.push({ autor: "centro", texto: pregunta.enChat, clave: `p-${pregunta.id}` });
      const elegida = pregunta.opciones.find((o) => o.id === respuestas[pregunta.id]);
      if (elegida) {
        lista.push({ autor: "persona", texto: elegida.etiqueta, clave: `r-${pregunta.id}` });
      }
    });
    return lista;
  }, [paso, respuestas]);

  useEffect(() => {
    if (modo !== "conversacion") return;
    setEscribiendo(true);
    const reloj = window.setTimeout(() => setEscribiendo(false), 560);
    return () => window.clearTimeout(reloj);
  }, [paso, modo]);

  useEffect(() => {
    if (modo !== "conversacion" || !hilo.current) return;
    hilo.current.scrollTop = hilo.current.scrollHeight;
  }, [turnos.length, escribiendo, modo]);

  function responder(preguntaId: string, opcionId: string) {
    setRespuestas((previas) => ({ ...previas, [preguntaId]: opcionId }));
    setPaso((valor) => valor + 1);
    setSalida("ninguna");
  }

  function volver() {
    setPaso((valor) => Math.max(0, valor - 1));
    setSalida("ninguna");
  }

  function reiniciar() {
    setRespuestas({});
    setPaso(0);
    setAcepta(false);
    setSalida("ninguna");
  }

  const avance = Math.round((Math.min(paso, preguntas.length) / preguntas.length) * 100);
  const registroActual = terminado ? registro(respuestas, resultado, consentimiento.version) : null;
  const maximo = Math.max(...resultado.puntajes.map((p) => p.puntos), 1);

  return (
    <div className={estilos.marco}>
      <div className={estilos.cabecera}>
        <div>
          <p className={estilos.titulito}>El orientador</p>
          <p className={estilos.aclaracion}>
            Las dos vistas corren sobre el mismo motor. Mismas preguntas, mismas reglas, mismo registro.
          </p>
        </div>
        <div className={estilos.selector} role="group" aria-label="Forma de responder">
          <button
            type="button"
            className={modo === "formulario" ? estilos.opcionActiva : estilos.opcion}
            onClick={() => setModo("formulario")}
          >
            <Lista className={estilos.iconoChico} />
            Cuestionario
          </button>
          <button
            type="button"
            className={modo === "conversacion" ? estilos.opcionActiva : estilos.opcion}
            onClick={() => setModo("conversacion")}
          >
            <Chat className={estilos.iconoChico} />
            Conversación
          </button>
        </div>
      </div>

      <div className={estilos.cuerpo}>
        {!terminado && modo === "formulario" && (
          <div className={estilos.formulario}>
            <div className={estilos.progreso}>
              <div className={estilos.progresoBarra} style={{ width: `${avance}%` }} />
            </div>
            <p className={estilos.contador}>
              Pregunta {paso + 1} de {preguntas.length}
            </p>
            <div key={preguntaActual.id} className={estilos.entrada}>
              <h3 className={estilos.pregunta}>{preguntaActual.titulo}</h3>
              <p className={estilos.ayuda}>{preguntaActual.ayuda}</p>
              <div className={estilos.opciones}>
                {preguntaActual.opciones.map((opcion, indice) => (
                  <button
                    key={opcion.id}
                    type="button"
                    className={estilos.tarjetaOpcion}
                    style={{ animationDelay: `${70 + indice * 60}ms` }}
                    onClick={() => responder(preguntaActual.id, opcion.id)}
                  >
                    <span>{opcion.etiqueta}</span>
                    <Flecha className={estilos.flecha} />
                  </button>
                ))}
              </div>
              {paso > 0 && (
                <button type="button" className={estilos.volver} onClick={volver}>
                  Volver a la anterior
                </button>
              )}
            </div>
          </div>
        )}

        {!terminado && modo === "conversacion" && (
          <div className={estilos.conversacion}>
            <div className={estilos.hilo} ref={hilo}>
              {turnos.map((turno) => (
                <div
                  key={turno.clave}
                  className={turno.autor === "centro" ? estilos.burbujaCentro : estilos.burbujaPersona}
                >
                  {turno.texto}
                </div>
              ))}
              {escribiendo && (
                <div className={estilos.escribiendo} aria-label="Escribiendo">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>
            {!escribiendo && (
              <div className={estilos.fichas}>
                {preguntaActual.opciones.map((opcion, indice) => (
                  <button
                    key={opcion.id}
                    type="button"
                    className={estilos.ficha}
                    style={{ animationDelay: `${indice * 55}ms` }}
                    onClick={() => responder(preguntaActual.id, opcion.id)}
                  >
                    {opcion.etiqueta}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {terminado && (
          <div className={estilos.resultado}>
            <p className={estilos.titulito}>Lo que te sugerimos</p>
            <div className={estilos.sugeridos}>
              {resultado.recomendados.map((recomendado, indice) => {
                const ficha = servicios.find((s) => s.id === recomendado.id)!;
                return (
                  <article
                    key={recomendado.id}
                    className={estilos.sugerido}
                    style={{ animationDelay: `${indice * 130}ms` }}
                  >
                    <h3 className={estilos.nombreSugerido}>{ficha.nombre}</h3>
                    <p className={estilos.duracion}>{ficha.duracion}</p>
                    <p className={estilos.textoSugerido}>{ficha.texto}</p>
                  </article>
                );
              })}
            </div>

            {resultado.motivoBloqueo && <p className={estilos.nota}>{resultado.motivoBloqueo}</p>}

            <div className={estilos.puntajes}>
              <p className={estilos.tituloPuntajes}>Cómo quedó el puntaje</p>
              {resultado.puntajes.map((puntaje, indice) => (
                <div key={puntaje.id} className={estilos.filaPuntaje}>
                  <span className={estilos.etiquetaPuntaje}>{puntaje.nombre}</span>
                  <span className={estilos.canal}>
                    <span
                      className={puntaje.bloqueado ? estilos.barraApagada : estilos.barra}
                      style={{
                        width: `${Math.round((puntaje.puntos / maximo) * 100)}%`,
                        animationDelay: `${indice * 90}ms`,
                      }}
                    />
                  </span>
                  <span className={estilos.valorPuntaje}>
                    {puntaje.bloqueado ? "fuera" : puntaje.puntos}
                  </span>
                </div>
              ))}
            </div>

            <p className={estilos.aviso}>
              Esto es una orientación para elegir por dónde empezar. No es un diagnóstico médico ni
              reemplaza una consulta con su profesional de salud.
            </p>

            <label className={estilos.consentimiento}>
              <input
                type="checkbox"
                checked={acepta}
                onChange={(evento) => setAcepta(evento.target.checked)}
              />
              <span>
                {consentimiento.texto} <span className={estilos.version}>({consentimiento.version})</span>
              </span>
            </label>

            <div className={estilos.acciones}>
              <button
                type="button"
                className={estilos.principal}
                disabled={!acepta}
                onClick={() => setSalida("whatsapp")}
              >
                Seguir por WhatsApp
              </button>
              <button
                type="button"
                className={estilos.secundario}
                disabled={!acepta}
                onClick={() => setSalida("reserva")}
              >
                Reservar una consulta
              </button>
              <button type="button" className={estilos.volver} onClick={reiniciar}>
                Empezar de nuevo
              </button>
            </div>
            {!acepta && <p className={estilos.pendiente}>Marcá la autorización para seguir.</p>}

            {salida === "whatsapp" && registroActual && (
              <div className={estilos.salida}>
                <p className={estilos.tituloSalida}>Esto es lo que le llega a quien atiende</p>
                <pre className={estilos.mensaje}>{mensajeWhatsapp(respuestas, resultado)}</pre>
                <p className={estilos.pie}>
                  El número del centro se configura una vez y el mensaje sale armado, así nadie tiene
                  que repetir lo que ya contestó.
                </p>
              </div>
            )}

            {salida === "reserva" && registroActual && (
              <div className={estilos.salida}>
                <p className={estilos.tituloSalida}>Reserva tomada</p>
                <p className={estilos.reserva}>
                  <Tilde className={estilos.tilde} /> Referencia {referenciaDe(respuestas)}, jueves 14 de
                  febrero a las 10:30, presencial.
                </p>
                <p className={estilos.pie}>
                  La agenda queda del lado del centro y el registro de abajo viaja con la reserva.
                </p>
              </div>
            )}

            {registroActual && (
              <div className={estilos.registro}>
                <p className={estilos.tituloSalida}>Lo que queda guardado</p>
                <div className={estilos.tabla}>
                  <div className={estilos.filaTabla}>
                    <span>referencia</span>
                    <span>{registroActual.referencia}</span>
                  </div>
                  <div className={estilos.filaTabla}>
                    <span>consentimiento</span>
                    <span>
                      {acepta ? `${registroActual.consentimiento}, ${registroActual.fecha}` : "sin aceptar"}
                    </span>
                  </div>
                  {registroActual.respuestas.map((linea) => (
                    <div key={linea.pregunta} className={estilos.filaTabla}>
                      <span>{linea.pregunta}</span>
                      <span>{linea.respuesta}</span>
                    </div>
                  ))}
                </div>
                <p className={estilos.pie}>
                  Las preguntas, las reglas y las respuestas viven en la base del centro, en filas como
                  estas. Por eso se pueden editar sin tocar código, exportar cuando haga falta y leer
                  después desde un motor de reglas más fino.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
