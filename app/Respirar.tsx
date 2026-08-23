import estilos from "./respirar.module.css";

export default function Respirar() {
  return (
    <section className={estilos.banda} aria-label="Práctica de respiración">
      <div className={`contenedor ${estilos.fila}`}>
        <div className={estilos.texto}>
          <p className={estilos.rotulo}>Probalo ahora</p>
          <h2 className={estilos.titulo}>
            Cuatro tiempos adentro,
            <br />
            seis afuera
          </h2>
          <p className={estilos.detalle}>
            Es la práctica más corta que enseñamos y la que más rápido se nota. Seguí el círculo
            durante un minuto y fijate qué pasa con los hombros. Esto mismo, hecho diez minutos por
            día, es lo primero que le pedimos a quien llega durmiendo mal.
          </p>
        </div>

        <div className={estilos.escenario} aria-hidden="true">
          <span className={estilos.halo} />
          <span className={estilos.circulo} />
          <span className={estilos.leyendas}>
            <span className={estilos.inhalar}>Inhalá</span>
            <span className={estilos.sostener}>Sostené</span>
            <span className={estilos.exhalar}>Exhalá</span>
          </span>
        </div>
      </div>
    </section>
  );
}
