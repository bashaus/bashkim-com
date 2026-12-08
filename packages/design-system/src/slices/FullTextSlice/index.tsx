import RichTextFormatter from "@bashkim-com/design-system/RichTextFormatter";
import {
  FullTextSliceTypeFragment,
  FullTextSliceTypePrimaryFragmentDoc,
  getFragmentData,
} from "@bashkim-com/prismic-dal";

import FullTextPartial from "../../partials/FullTextPartial";

export type FullTextSliceProps = Readonly<{
  slice: FullTextSliceTypeFragment;
}>;

export default function FullTextSlice({ slice }: FullTextSliceProps) {
  if (!slice.primary) {
    return null;
  }

  const primary = getFragmentData(
    FullTextSliceTypePrimaryFragmentDoc,
    slice.primary,
  );
  const { full_text_slice_type_body: body } = primary;

  return (
    <FullTextPartial>
      <RichTextFormatter field={body} />
    </FullTextPartial>
  );
}
