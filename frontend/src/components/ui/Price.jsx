const priceFormatter = new Intl.NumberFormat("ja-JP", {
  style: "currency",
  currency: "JPY",
});

function Price({ amount, className = "price" }) {
  return (
    <p className={className}>
      <span className="price-value">{priceFormatter.format(amount)}</span>
      <span className="price-note">税込</span>
    </p>
  );
}

export default Price;
