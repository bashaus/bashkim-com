import type { LinkField } from "@prismicio/client";

import { graphql } from "../../gql";
import { PrismicLinkableFragment } from "../../gql/graphql";

export const PrismicLinkable = graphql(`
  fragment PrismicLinkable on _Linkable {
    __typename
    _linkType
    ... on _ExternalLink {
      url
      target
    }
    ... on _Document {
      _meta {
        id
        uid
        type
        lang
        tags
        firstPublicationDate
        lastPublicationDate
      }
    }
    ... on _FileLink {
      url
      name
      size
    }
  }
`);

export function linkableToPrismicLink(
  link: PrismicLinkableFragment | null | undefined,
): LinkField {
  if (!link) {
    return { link_type: "Any" };
  }

  if (link.__typename === "_ExternalLink") {
    return {
      link_type: "Web",
      url: link.url,
      ...(link.target ? { target: link.target } : {}),
    };
  }

  if (link.__typename === "_FileLink") {
    return {
      link_type: "Media",
      id: "",
      name: link.name,
      kind: "document",
      url: link.url,
      size: String(link.size),
    };
  }

  if ("_meta" in link) {
    return {
      link_type: "Document",
      id: link._meta.id,
      type: link._meta.type,
      tags: link._meta.tags,
      lang: link._meta.lang,
      ...(link._meta.uid ? { uid: link._meta.uid } : {}),
    };
  }

  return { link_type: "Any" };
}
