export const Header = (props) => {
  const data = props.data;

  return (
    <header id="header" className="hero">
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>
      <div className="container hero-container">
        <div className="hero-text">
          <span className="hero-badge">
            <i className="fa fa-code"></i> Desenvolvimento de software
          </span>
          <h1>
            {data ? data.title : "Carregando"}{" "}
            <span className="hero-highlight">{data ? data.highlight : ""}</span>
          </h1>
          <p>{data ? data.paragraph : ""}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-custom btn-lg page-scroll">
              Fale com a gente
            </a>
            <a href="#products" className="btn hero-btn-outline btn-lg page-scroll">
              Ver produtos
            </a>
          </div>
          {data && data.stats && (
            <ul className="hero-stats">
              {data.stats.map((stat, i) => (
                <li key={i}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hero-visual">
          <div className="hero-window hero-window-back">
            <div className="window-bar">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <img src="img/portfolio/restaurante.png" alt="Sistema de Restaurante" />
          </div>
          <div className="hero-window hero-window-front">
            <div className="window-bar">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <img src="img/portfolio/achacliente.png" alt="Sistema Acha Cliente" />
          </div>
        </div>
      </div>
    </header>
  );
};
