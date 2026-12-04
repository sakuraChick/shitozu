const LOW_STOCK_THRESHOLD = 5;

/**
 * 在庫状況の表示。
 *
 * 状態は色だけでなく文言でも伝える。色覚特性や高コントラスト設定の利用者にも
 * 同じ情報が届くようにするため。
 */
function describeStock(stock) {
  if (stock <= 0) {
    return { tone: "out", label: "在庫なし" };
  }
  if (stock <= LOW_STOCK_THRESHOLD) {
    return { tone: "low", label: `残り ${stock} 点` };
  }
  return { tone: "in", label: "在庫あり" };
}

function StockBadge({ stock }) {
  const { tone, label } = describeStock(stock);

  return (
    <p className={`stock-badge stock-badge-${tone}`}>
      <span className="stock-dot" aria-hidden="true" />
      {label}
    </p>
  );
}

export default StockBadge;
