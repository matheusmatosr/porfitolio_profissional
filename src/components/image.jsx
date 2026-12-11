export const Image = ({ title, largeImage, smallImage, url }) => {
  return (
    <a
      className="portfolio-card"
      href={url || largeImage}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
    >
      <div className="portfolio-thumb">
        <div className="window-bar">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <img src={smallImage} alt={title} />
      </div>
      <div className="portfolio-info">
        <h4>{title}</h4>
        <span className="portfolio-link">
          Ver site <i className="fa fa-external-link"></i>
        </span>
      </div>
    </a>
  );
};
