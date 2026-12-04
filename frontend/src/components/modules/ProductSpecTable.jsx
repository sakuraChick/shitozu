/**
 * 商品仕様の一覧。
 *
 * 項目と値の対応なので dl を使う。見た目のための div ではなく、
 * 構造そのものが「定義リスト」であることを示しておく。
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
