import { requestJson } from "./client.js";

/**
 * Product endpoints.
 *
 * Expected contract — the back end should return these shapes:
 *
 *   GET /api/products
 *     200 -> [Product, ...]
 *
 *   GET /api/products/:slug
 *     200 -> Product
 *     404 -> when no product has that slug
 *
 *   Product {
 *     slug:        string   unique, URL-safe identifier
 *     name:        string
 *     status:      string   display label, e.g. "COLLECTION"
 *     price:       number   minor-unit-free integer in JPY
 *     stock:       number   0 means sold out
 *     image:       string   absolute or root-relative URL
 *     imageAlt:    string
 *     description: string
 *     details:     [string, string][]   label/value pairs for the spec table
 *   }
 *
 * src/data/products.js holds the same shape as fixture data and can be used
 * to seed the back end.
 */

export function fetchProducts(signal) {
  return requestJson("/products", { signal });
}

export function fetchProductBySlug(slug, signal) {
  return requestJson(`/products/${encodeURIComponent(slug)}`, { signal });
}
