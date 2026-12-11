import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "Sobre" },
  { href: "#services", label: "Serviços" },
  { href: "#products", label: "Produtos" },
  { href: "#portfolio", label: "Projetos" },
];

export const Brand = ({ light }) => (
  <span className={`brand${light ? " brand-light" : ""}`}>
    <span className="brand-mark">{"{V}"}</span>
    <span className="brand-text">
      <strong>VERTEX</strong>
      <small>SISTEMAS</small>
    </span>
  </span>
);

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      id="menu"
      className={`navbar navbar-default navbar-fixed-top${
        scrolled ? " is-scrolled" : ""
      }`}
    >
      <div className="container">
        <div className="navbar-header">
          <button
            type="button"
            className="navbar-toggle collapsed"
            data-toggle="collapse"
            data-target="#bs-example-navbar-collapse-1"
          >
            <span className="sr-only">Abrir menu</span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
          <a className="navbar-brand page-scroll" href="#page-top">
            <Brand />
          </a>
        </div>

        <div
          className="collapse navbar-collapse"
          id="bs-example-navbar-collapse-1"
        >
          <ul className="nav navbar-nav navbar-right">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="page-scroll">
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-cta">
              <a href="#contact" className="page-scroll">
                Fale conosco
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
