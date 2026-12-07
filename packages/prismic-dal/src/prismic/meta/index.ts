import { graphql } from "../../gql";

export const MetaModel = graphql(`
  fragment MetaModel on Meta {
    __typename
    id
    lang
    # alternateLanguages
    uid
    tags
    type
    firstPublicationDate
    lastPublicationDate
  }
`);
