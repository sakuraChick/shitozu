const LOW_STOCK_THRESHOLD = 5;

/**
 * Describe stock level.
 *
 * The state is carried by wording as well as colour, so the same information
 * reaches readers using high-contrast modes or with colour vision deficiency.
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
