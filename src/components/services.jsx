export const Services = (props) => {
  return (
    <section id="services">
      <div className="container">
        <div className="section-title">
          <span className="section-eyebrow">Serviços</span>
          <h2>O que fazemos</h2>
          <p>
            Do planejamento à entrega, cuidamos de cada etapa para que a
            tecnologia trabalhe a favor da sua empresa.
          </p>
        </div>
        <div className="services-grid">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`} className="service-card">
                  <span className="service-icon">
                    <i className={d.icon}></i>
                  </span>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                </div>
              ))
            : "Carregando..."}
        </div>
      </div>
    </section>
  );
};
