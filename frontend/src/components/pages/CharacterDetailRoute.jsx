import { useParams } from "react-router-dom";
import { findProductBySlug } from "../../data/products.js";
import CharacterDetailPage from "./CharacterDetailPage.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

/**
 * 経路 /stock/:productSlug のデータ解決を担当する層。
 *
 * 表示は CharacterDetailPage に任せ、ここは「どの商品か」を決めるだけ。
 * バックエンドが用意できたら、差し替えるのはこのファイルだけで済む。
 */
function CharacterDetailRoute() {
  const { productSlug } = useParams();
  const product = findProductBySlug(productSlug);

  if (!product) {
    return <NotFoundPage />;
  }

  return <CharacterDetailPage {...product} />;
}

export default CharacterDetailRoute;
