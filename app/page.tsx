import Aparecer from "./Aparecer";
import Encabezado from "./Encabezado";
import Orientacion from "./Orientacion";
import Respirar from "./Respirar";
import { horarios, servicios } from "@/lib/contenido";
import { Circulo, Hoja, Onda, Pin, Reloj, Sendero } from "./icons";
import estilos from "./page.module.css";

const iconos = {
  consulta: Hoja,
  yoga: Sendero,
  respiracion: Onda,
  programa: Circulo,
};

export default function Pagina() {
  return (
    <>
      <Encabezado />

      <main id="inicio">
        <section className={estilos.portada}>
          <div className={estilos.portadaImagen} />
          <div className={estilos.velo} />
          <div className={`contenedor ${estilos.portadaTexto}`}>
            <p className={estilos.ubicacion}>Punta del Este, presencial y en línea</p>
            <h1 className={estilos.titular}>
              Empezar por lo que
              <br />
              tu cuerpo está pidiendo
            </h1>
            <p className={estilos.bajada}>
              Ayurveda, yoga y respiración consciente en un mismo lugar. Antes de reservar podés
              responder seis preguntas y saber por dónde te conviene entrar.
            </p>
            <div className={estilos.botones}>
              <a href="#orientacion" className={estilos.botonClaro}>
                Responder las seis preguntas
              </a>
              <a href="#servicios" className={estilos.botonBorde}>
                Ver los servicios
              </a>
            </div>
          </div>
        </section>

        <section id="servicios" className={estilos.seccion}>
          <div className="contenedor">
            <Aparecer>
              <p className="rotulo">Lo que hacemos</p>
              <h2 className={estilos.tituloSeccion}>
                Cuatro caminos que se cruzan entre sí
              </h2>
              <p className={estilos.introSeccion}>
                Casi nadie llega sabiendo cuál le sirve, y está bien que sea así. Lo habitual es
                empezar por uno y sumar otro cuando el cuerpo ya aflojó un poco.
              </p>
            </Aparecer>

            <div className={estilos.grillaServicios}>
              {servicios.map((servicio, indice) => {
                const Icono = iconos[servicio.id];
                return (
                  <Aparecer key={servicio.id} retraso={indice * 90}>
                    <article className={estilos.servicio}>
                      <div className={estilos.marcoImagen}>
                        <img src={servicio.imagen} alt={servicio.nombre} className={estilos.imagenServicio} />
                      </div>
                      <div className={estilos.encabezadoServicio}>
                        <Icono className={estilos.iconoServicio} />
                        <h3 className={estilos.nombreServicio}>{servicio.nombre}</h3>
                      </div>
                      <p className={estilos.lineaServicio}>{servicio.linea}</p>
                      <p className={estilos.textoServicio}>{servicio.texto}</p>
                      <p className={estilos.detalleServicio}>{servicio.detalle}</p>
                      <p className={estilos.duracionServicio}>{servicio.duracion}</p>
                    </article>
                  </Aparecer>
                );
              })}
            </div>
          </div>
        </section>

        <Respirar />

        <section id="orientacion" className={estilos.seccionOrientacion}>
          <div className="contenedor">
            <Aparecer>
              <div className={estilos.cabezalOrientacion}>
                <div>
                  <p className="rotulo">Orientación</p>
                  <h2 className={estilos.tituloSeccion}>
                    Seis preguntas y una sugerencia,
                    <br />
                    sin diagnósticos
                  </h2>
                </div>
                <p className={estilos.introOrientacion}>
                  Cada respuesta suma puntos a uno o dos servicios y gana el más alto, así que sumar un
                  servicio nuevo no obliga a rehacer nada. Podés responderlo como formulario o
                  conversando, y el resultado es el mismo porque debajo hay un solo motor.
                </p>
              </div>
            </Aparecer>

            <Aparecer retraso={120}>
              <Orientacion />
            </Aparecer>
          </div>
        </section>

        <section id="centro" className={estilos.seccion}>
          <div className={`contenedor ${estilos.centro}`}>
            <Aparecer className={estilos.centroImagen}>
              <img src="/img/sala.jpg" alt="Sala de práctica del centro" className={estilos.imagenSala} />
            </Aparecer>
            <Aparecer retraso={120} className={estilos.centroTexto}>
              <p className="rotulo">El centro</p>
              <h2 className={estilos.tituloSeccion}>Un lugar para bajar el ritmo</h2>
              <p>
                Trabajamos en grupos chicos y con agenda holgada entre una persona y la siguiente,
                porque la parte que más sirve casi siempre pasa en los últimos diez minutos, cuando
                alguien se anima a contar cómo duerme de verdad.
              </p>
              <p>
                En temporada el centro se llena de gente que está unos días y busca algo puntual. El
                resto del año es más de vecinos y de procesos largos. Las dos cosas conviven bien
                mientras cada persona reciba lo que su tiempo permite sostener.
              </p>
              <ul className={estilos.horarios}>
                {horarios.map((franja) => (
                  <li key={franja.dia}>
                    <Reloj className={estilos.iconoLista} />
                    <span>
                      <strong>{franja.dia}</strong>
                      <br />
                      {franja.franja}
                    </span>
                  </li>
                ))}
              </ul>
            </Aparecer>
          </div>
        </section>

        <section id="contacto" className={estilos.contacto}>
          <div className="contenedor">
            <Aparecer>
              <p className="rotulo">Contacto</p>
              <h2 className={estilos.tituloContacto}>
                Escribinos y coordinamos
                <br />
                la primera sesión
              </h2>
              <div className={estilos.datos}>
                <p>
                  <Pin className={estilos.iconoLista} />
                  <span>Parada 8, La Brava, Punta del Este, Maldonado</span>
                </p>
                <p>
                  <Reloj className={estilos.iconoLista} />
                  <span>Lunes a viernes de 8:00 a 20:00, sábados hasta las 14:00</span>
                </p>
              </div>
              <a href="#orientacion" className={estilos.botonContacto}>
                Empezar por la orientación
              </a>
            </Aparecer>
          </div>
        </section>
      </main>

      <footer className={estilos.pieSitio}>
        <div className={`contenedor ${estilos.filaPie}`}>
          <div>
            <p className={estilos.marcaPie}>Sattva</p>
            <p className={estilos.lemaPie}>Ayurveda, yoga y respiración consciente</p>
          </div>
          <nav className={estilos.navPie} aria-label="Pie de página">
            <a href="#servicios">Servicios</a>
            <a href="#orientacion">Orientación</a>
            <a href="#centro">El centro</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
        <div className={`contenedor ${estilos.legal}`}>
          <p>
            Los textos, los horarios, la dirección y las respuestas guardadas son datos de ejemplo,
            puestos para mostrar cómo funciona la orientación. Ninguna cifra de esta página es un
            precio ni una cotización.
          </p>
          <p>Sattva 2026, Punta del Este</p>
        </div>
      </footer>
    </>
  );
}
