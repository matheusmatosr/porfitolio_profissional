import { Image } from "./image";

export const Gallery = (props) => {
  return (
    <section id="portfolio">
      <div className="container">
        <div className="section-title">
          <span className="section-eyebrow">Projetos</span>
          <h2>Projetos sob medida</h2>
          <p>
            Desenvolvidos individualmente para atender às necessidades
            específicas de cada empresa, com foco em design moderno,
            performance e usabilidade.
          </p>
        </div>
        <div className="portfolio-grid">
          {props.data
            ? props.data.map((d, i) => (
                <Image
                  key={`${d.title}-${i}`}
                  title={d.title}
                  largeImage={d.largeImage}
                  smallImage={d.smallImage}
                  url={d.url}
                />
              ))
            : "Carregando..."}
        </div>
      </div>
    </section>
  );
};
