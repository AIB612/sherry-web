export type SortFilterItem = {
  title: string;
  slug: string | null;
  sortKey: "RELEVANCE" | "BEST_SELLING" | "CREATED_AT" | "PRICE";
  reverse: boolean;
};

export const defaultSort: SortFilterItem = {
  title: "Relevance",
  slug: null,
  sortKey: "RELEVANCE",
  reverse: false,
};

export const sorting: SortFilterItem[] = [
  defaultSort,
  {
    title: "Newest first",
    slug: "newest",
    sortKey: "CREATED_AT",
    reverse: true,
  },
  {
    title: "Oldest first",
    slug: "oldest",
    sortKey: "CREATED_AT",
    reverse: false,
  },
];

export const TAGS = {
  collections: "collections",
  products: "products",
  cart: "cart",
};

export const HIDDEN_PRODUCT_TAG = "nextjs-frontend-hidden";
export const DEFAULT_OPTION = "Default Title";
export const SHOPIFY_GRAPHQL_API_ENDPOINT = "/api/2023-01/graphql.json";

// Set to true to show the Software.it link in the top-right header again.
export const SHOW_SOFTWARE_IT_NAV_LINK = false;
