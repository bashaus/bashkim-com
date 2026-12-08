import { useLinkResolver } from "@bashkim-com/design-system/LinkResolver";
import {
  CollaboratorSliceTypeFragment,
  CollaboratorSliceTypePrimaryFragmentDoc,
  getFragmentData,
  linkableToPrismicLink,
  PeerModelFragmentDoc,
  PrismicLinkableFragmentDoc,
} from "@bashkim-com/prismic-dal";
import MuiLink from "@mui/material/Link";
import ListItemText from "@mui/material/ListItemText";
import { asLink } from "@prismicio/client";

export type CollaboratorSliceProps = Readonly<{
  slice: CollaboratorSliceTypeFragment;
}>;

export default function CollaboratorSlice({ slice }: CollaboratorSliceProps) {
  const linkResolver = useLinkResolver();

  if (!slice.primary) {
    return null;
  }

  const primary = getFragmentData(
    CollaboratorSliceTypePrimaryFragmentDoc,
    slice.primary,
  );
  const {
    collaborator_slice_type_company: company,
    collaborator_slice_type_role: role,
    collaborator_slice_type_peer: peer,
  } = primary;

  if (!peer || !(" $fragmentRefs" in peer)) {
    return null;
  }

  const { peer_name: name, peer_website: website } = getFragmentData(
    PeerModelFragmentDoc,
    peer,
  );
  const linkable = website
    ? getFragmentData(PrismicLinkableFragmentDoc, website)
    : null;
  const url =
    asLink(linkableToPrismicLink(linkable), { linkResolver }) ?? undefined;

  return (
    <ListItemText
      primary={
        <>
          {!url && <>{name}</>}
          {!!url && (
            <MuiLink href={url} target="_blank" rel="noreferrer noopener">
              {name}
            </MuiLink>
          )}
        </>
      }
      secondary={
        <>
          {!!company && (
            <>
              {company}
              <br />
              {role}
            </>
          )}
          {!company && <>{role}</>}
        </>
      }
    />
  );
}
