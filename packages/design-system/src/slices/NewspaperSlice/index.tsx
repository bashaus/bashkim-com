import RichTextFormatter from "@bashkim-com/design-system/RichTextFormatter";
import {
  getFragmentData,
  NewspaperSliceTypeFieldFragmentDoc,
  NewspaperSliceTypeFragment,
} from "@bashkim-com/prismic-dal";

import NewspaperPartial from "../../partials/NewspaperPartial";

export type NewspaperSliceProps = Readonly<{
  slice: NewspaperSliceTypeFragment;
}>;

export default function NewspaperSlice({ slice }: NewspaperSliceProps) {
  if (!slice.fields) {
    return null;
  }
  const fields = slice.fields.map((field) =>
    getFragmentData(NewspaperSliceTypeFieldFragmentDoc, field),
  );

  if (!fields) {
    return null;
  }

  return (
    <NewspaperPartial>
      {fields.map((field) => {
        const { newspaper_slice_type_group: group } = field;
        return <RichTextFormatter field={group} key={JSON.stringify(group)} />;
      })}
    </NewspaperPartial>
  );
}
