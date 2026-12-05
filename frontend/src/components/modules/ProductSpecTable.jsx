/**
 * Product specification list.
 *
 * Marked up as a dl because the content genuinely is term/value pairs. A
 * stack of divs would look the same and tell assistive technology nothing.
 */
function ProductSpecTable({ details }) {
  if (!details || details.length === 0) {
    return null;
  }

  return (
    <dl className="spec-table">
      {details.map(([term, value]) => (
        <div className="spec-row" key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default ProductSpecTable;
