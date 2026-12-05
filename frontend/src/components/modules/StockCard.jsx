import { Link } from "react-router-dom";

function StockCard({ image, name, status, href, linkLabel = "詳細を見る" }) {
  return (
    <article className="stock-card">
      <img src={image} alt={name} />
      <div>
        <p className="eyebrow">{status}</p>
        <h2>{name}</h2>
        <Link className="stock-link" to={href}>
          {linkLabel}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default StockCard;
