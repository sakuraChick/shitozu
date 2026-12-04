import { Link } from "react-router-dom";
import Price from "../ui/Price.jsx";
import StockBadge from "../ui/StockBadge.jsx";
import QuantityPicker from "../modules/QuantityPicker.jsx";
import ProductSpecTable from "../modules/ProductSpecTable.jsx";

/**
 * 商品詳細ページ。表示だけを担当し、データの取得も経路の解決も行わない。
 *
 * name / description / price / stock は必須。
 * 残りは表示を補うための任意の props。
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
    <main className="page-shell detail-page">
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
    </main>
  );
}

export default CharacterDetailPage;
