import { products } from "../../data/products.js";
import StockCard from "../modules/StockCard.jsx";

function StockPage() {
  return (
    <main className="page-shell stock-page">
      <header className="stock-heading">
        <p className="eyebrow">THE COLLECTION</p>
        <h1 className="page-title">在庫情報</h1>
        <p className="page-intro">現在のコレクションをご覧ください。販売状況は随時更新します。</p>
      </header>

      <div className="stock-grid">
        {products.map((product) => (
          <StockCard
            key={product.slug}
            image={product.image}
            name={product.name}
            status={product.status}
            href={`/stock/${product.slug}`}
            linkLabel={product.stock > 0 ? undefined : "発売情報"}
          />
        ))}
      </div>
    </main>
  );
}

export default StockPage;
