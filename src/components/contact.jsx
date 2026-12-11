import { useState } from "react";
import emailjs from "emailjs-com";
import { Brand } from "./navigation";

const initialState = {
  name: "",
  email: "",
  message: "",
};

export const Contact = (props) => {
  const [{ name, email, message }, setState] = useState(initialState);
  const [status, setStatus] = useState("idle");
  const data = props.data;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({ ...prevState, [name]: value }));
  };
  const clearState = () => setState({ ...initialState });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_6vld01u",
        "template_rpdraxu",
        e.target,
        "e_iO79QUz17hIW7gw"
      )
      .then(
        () => {
          clearState();
          setStatus("sent");
        },
        (error) => {
          console.log(error.text);
          setStatus("error");
        }
      );
  };

  return (
    <div>
      <section id="contact">
        <div className="hero-glow hero-glow-1"></div>
        <div className="container contact-grid">
          <div className="contact-intro">
            <span className="section-eyebrow">Contato</span>
            <h2>Vamos tirar sua ideia do papel?</h2>
            <p>
              Preencha o formulário ou fale direto com a gente. Respondemos o
              mais breve possível.
            </p>
            <ul className="contact-list">
              <li>
                <span className="contact-icon">
                  <i className="fa fa-map-marker"></i>
                </span>
                <div>
                  <small>Endereço</small>
                  {data ? data.address : ""}
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <i className="fa fa-phone"></i>
                </span>
                <div>
                  <small>Telefone</small>
                  {data ? data.phone : ""}
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <i className="fa fa-envelope-o"></i>
                </span>
                <div>
                  <small>Email</small>
                  {data ? data.email : ""}
                </div>
              </li>
            </ul>
            <div className="contact-social">
              <a
                href={data ? data.whatsapp : "/"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i className="fa fa-whatsapp"></i>
              </a>
              <a
                href={data ? data.instagram : "/"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fa fa-instagram"></i>
              </a>
            </div>
          </div>

          <form className="contact-form" name="sentMessage" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="form-group">
                <label htmlFor="name">Nome</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="Seu nome"
                  required
                  value={name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="voce@empresa.com"
                  required
                  value={email}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensagem</label>
              <textarea
                name="message"
                id="message"
                className="form-control"
                rows="5"
                placeholder="Conte um pouco sobre o seu projeto"
                required
                value={message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn btn-custom btn-lg"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Enviando..." : "Enviar mensagem"}
            </button>
            {status === "sent" && (
              <p className="form-status form-status-ok">
                <i className="fa fa-check-circle"></i> Mensagem enviada! Em
                breve entraremos em contato.
              </p>
            )}
            {status === "error" && (
              <p className="form-status form-status-error">
                <i className="fa fa-exclamation-circle"></i> Não foi possível
                enviar. Tente novamente ou chame no WhatsApp.
              </p>
            )}
          </form>
        </div>
      </section>
      <footer id="footer">
        <div className="container footer-inner">
          <Brand light />
          <p>&copy; 2026 Vertex Sistemas. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};
