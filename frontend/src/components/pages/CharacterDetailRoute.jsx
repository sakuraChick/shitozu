import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { fetchProductBySlug } from "../../api/products.js";
import { useAsyncData } from "../../hooks/useAsyncData.js";
import AsyncBoundary from "../ui/AsyncBoundary.jsx";
import CharacterDetailPage from "./CharacterDetailPage.jsx";

/**
 * Data layer for /stock/:productSlug.
 *
 * This file decides *which* product to show and deals with loading and
 * failure. CharacterDetailPage below it only renders. Keeping the two apart
 * means a change of data source — local fixtures today, the API now, a
 * router loader later — touches this file and nothing else.
 */
function CharacterDetailRoute() {
  const { productSlug } = useParams();

  const loadProduct = useCallback(
    (signal) => fetchProductBySlug(productSlug, signal),
    [productSlug],
  );

  const { data: product, error, isLoading } = useAsyncData(loadProduct, [productSlug]);

  return (
    <main className="page-shell detail-page">
      <AsyncBoundary isLoading={isLoading} error={error}>
        {product && <CharacterDetailPage {...product} />}
      </AsyncBoundary>
    </main>
  );
}

export default CharacterDetailRoute;
