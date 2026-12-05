import { requestJson } from "./client.js";

/**
 * Product endpoints.
 *
 * Response contract provided by the backend:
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
 *     image:       string   URL served by the front end
 *     imageAlt:    string
 *     description: string
 *     details:     [string, string][]   label/value pairs for the spec table
 *   }
 *
 */

export function fetchProducts(signal) {
  return requestJson("/products", { signal });
}

export function fetchProductBySlug(slug, signal) {
  return requestJson(`/products/${encodeURIComponent(slug)}`, { signal });
}
