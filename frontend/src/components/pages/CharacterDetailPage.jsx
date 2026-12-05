import { Link } from "react-router-dom";
import Price from "../ui/Price.jsx";
import StockBadge from "../ui/StockBadge.jsx";
import QuantityPicker from "../modules/QuantityPicker.jsx";
import ProductSpecTable from "../modules/ProductSpecTable.jsx";

/**
 * Product detail view. Presentation only — it neither fetches data nor reads
 * the route. Everything it needs arrives as props, which is what lets the
 * data source change without touching this file.
 *
 * name, description, price and stock are required; the rest is optional.
 */
function CharacterDetailPage({
  name,
  description,
  price,
  stock,
  image,
  imageAlt = "",
  status,
  details,
}) {
  const isSoldOut = stock <= 0;

  return (
    <>
      <nav className="detail-breadcrumb" aria-label="パンくずリスト">
        <Link to="/stock">在庫情報</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{name}</span>
      </nav>

      <div className="detail-layout">
        <figure className="detail-media">
          <img src={image} alt={imageAlt} />
        </figure>

        <div className="detail-info">
          {status && <p className="eyebrow">{status}</p>}
          <h1 className="page-title detail-name">{name}</h1>

          <Price amount={price} />
          <StockBadge stock={stock} />

          <p className="detail-description">{description}</p>

          <div className="detail-actions">
            <QuantityPicker max={stock} />
            <button type="button" className="buy-button" disabled={isSoldOut}>
              {isSoldOut ? "入荷をお待ちください" : "カートに入れる"}
            </button>
          </div>

          <ProductSpecTable details={details} />
        </div>
      </div>
    </>
  );
}

export default CharacterDetailPage;
