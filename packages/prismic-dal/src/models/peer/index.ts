import { graphql } from "../../gql";
import type { PeerModelFragment } from "../../gql/graphql";
import { isObject } from "../../helpers/is-object";

export const PeerModel = graphql(`
  fragment PeerModel on Peer {
    __typename
    peer_name
    peer_website {
      ...PrismicLinkable
    }
  }
`);

export function isPeer(p: unknown): p is PeerModelFragment {
  return isObject(p) && p["__typename"] === "Peer";
}
