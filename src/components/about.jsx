export const About = (props) => {
  const data = props.data;
  const reasons = data ? [...data.Why, ...data.Why2] : [];

  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <span className="section-eyebrow">Sobre nós</span>
            <h2>Tecnologia que resolve o problema do seu negócio</h2>
            <p>{data ? data.paragraph : "Carregando..."}</p>
            <a href="#portfolio" className="btn btn-custom page-scroll">
              Ver projetos
            </a>
          </div>
          <div className="about-card">
            <h3>Por que nos escolher?</h3>
            <ul className="about-reasons">
              {reasons.map((reason, i) => (
                <li key={`${reason}-${i}`}>
                  <i className="fa fa-check"></i>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
