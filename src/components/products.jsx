import React, { useState } from "react";

const ProductCard = ({ product }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="col-sm-6">
      <div className={`product-card${flipped ? " is-flipped" : ""}`}>
        <div className="product-card-inner">
          <div className="product-card-front">
            <img
              src={product.image}
              className="img-responsive"
              alt={product.title}
            />
            <div className="product-card-body">
              <h4>{product.title}</h4>
              <p>{product.summary}</p>
              {product.highlights && (
                <ul className="product-card-highlights">
                  {product.highlights.map((highlight, i) => (
                    <li key={i}>
                      <i className="fa fa-check-circle"></i> {highlight}
                    </li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                className="btn btn-custom"
                onClick={() => setFlipped(true)}
              >
                Saiba mais
              </button>
            </div>
          </div>
          <div className="product-card-back">
            <h4>{product.title}</h4>
            <p>{product.description}</p>
            {product.features && (
              <ul className="product-card-features">
                {product.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            )}
            <div className="product-card-actions">
              <a
                href="#contact"
                className="btn btn-custom page-scroll"
                onClick={() => setFlipped(false)}
              >
                Assinar
              </a>
              {product.url && (
                <a
                  href={product.url}
                  className="btn btn-site"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa fa-external-link"></i> Ver site
                </a>
              )}
              <button
                type="button"
                className="btn btn-link"
                onClick={() => setFlipped(false)}
              >
                Voltar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Products = (props) => {
  return (
    <div id="products">
      <div className="container">
        <div className="section-title">
          <span className="section-eyebrow">Produtos</span>
          <h2>Sistemas prontos para usar</h2>
          <p>
            Além de projetos sob medida, temos sistemas 100% prontos para uso,
            desenvolvidos com base em anos de experiência no setor e
            disponíveis por assinatura mensal para qualquer empresa do ramo.
          </p>
        </div>
        <div className="row products-row">
          {props.data
            ? props.data.map((product, i) => (
                <ProductCard key={`${product.title}-${i}`} product={product} />
              ))
            : "Carregando..."}
        </div>
      </div>
    </div>
  );
};
