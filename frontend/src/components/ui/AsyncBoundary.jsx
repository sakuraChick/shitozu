import { HttpError } from "../../api/client.js";

/**
 * Renders the loading and error states around asynchronously loaded content.
 *
 * Keeping this in one place means every page reports failure the same way,
 * and no page forgets to handle it.
 */
function AsyncBoundary({ isLoading, error, notFound, children }) {
  if (isLoading) {
    return (
      <p className="async-state async-loading" role="status">
        読み込み中…
      </p>
    );
  }

  if (error) {
    const isMissing = error instanceof HttpError && error.status === 404;

    return (
      <p className="async-state async-error" role="alert">
        {isMissing ? (notFound ?? "お探しの商品は見つかりませんでした。") : "読み込みに失敗しました。時間をおいて再度お試しください。"}
      </p>
    );
  }

  return children;
}

export default AsyncBoundary;
