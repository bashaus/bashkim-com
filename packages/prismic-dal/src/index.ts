export {
  type FragmentType,
  useFragment as getFragmentData,
  graphql,
  makeFragmentData,
} from "./gql";
export * from "./gql/graphql";
export { default as introspectionResult } from "./gql/possibleTypes";

/* models */

export * from "./models/case-study-body";
export * from "./models/case-study-details";
export * from "./models/case-study-page";
export * from "./models/home-page";
export * from "./models/peer";
export * from "./models/portfolio-page";
export * from "./models/portfolio-page-featured";
export * from "./models/sitemap-case-study";
export * from "./models/sitemap-home-page";
export * from "./models/sitemap-portfolio-page";
export * from "./models/slice";
export * from "./models/technology";

/* prismic */

export * from "./prismic/linkable";

/* queries */

export * from "./queries/get-case-studies";
export * from "./queries/get-case-study-body";
export * from "./queries/get-case-study-page";
export * from "./queries/get-home-page";
export * from "./queries/get-portfolio-page";
export * from "./queries/get-sitemap-case-studies";
export * from "./queries/get-sitemap-pages";

/* slice types */

export * from "./slice-types/accolade";
export * from "./slice-types/captioned-image";
export * from "./slice-types/captioned-magazine";
export * from "./slice-types/captioned-screenshots";
export * from "./slice-types/captioned-video";
export * from "./slice-types/carousel-images";
export * from "./slice-types/carousel-phones";
export * from "./slice-types/collaborator";
export * from "./slice-types/exhibition";
export * from "./slice-types/full-text";
export * from "./slice-types/grid-embed";
export * from "./slice-types/grid-video";
export * from "./slice-types/newspaper";
export * from "./slice-types/portfolio-category";
export * from "./slice-types/subtitle";
