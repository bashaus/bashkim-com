import RichTextFormatter from "@bashkim-com/design-system/RichTextFormatter";
import {
  ExhibitionSliceTypeFragment,
  ExhibitionSliceTypePrimaryFragmentDoc,
  getFragmentData,
} from "@bashkim-com/prismic-dal";

import LifespanFormatter from "../../formatters/LifespanFormatter";

export type ExhibitionSliceProps = Readonly<{
  slice: ExhibitionSliceTypeFragment;
}>;

export default function ExhibitionSlice({ slice }: ExhibitionSliceProps) {
  if (!slice.primary) {
    return null;
  }

  const primary = getFragmentData(
    ExhibitionSliceTypePrimaryFragmentDoc,
    slice.primary,
  );
  const {
    exhibition_slice_type_name: name,
    // exhibition_slice_type_link: link,
    exhibition_slice_type_opening_date: openingDate,
    exhibition_slice_type_closing_date: closingDate,
    exhibition_slice_type_location: location,
  } = primary;

  return (
    <>
      <RichTextFormatter field={name} />
      <RichTextFormatter field={location} />
      {!!openingDate && (
        <LifespanFormatter
          startDate={openingDate}
          endDate={closingDate ?? undefined}
        />
      )}
    </>
  );
}
