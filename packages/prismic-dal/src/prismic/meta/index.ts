import { graphql } from "../../gql";

export const MetaModel = graphql(`
  fragment MetaModel on Meta {
    __typename
    id
    lang
    uid
    tags
    type
    firstPublicationDate
    lastPublicationDate
  }
`);
