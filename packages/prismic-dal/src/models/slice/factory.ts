import { Factory } from "fishery";

import { SliceModelFragment } from "../../gql/graphql";
import { captionedImageSliceFactory } from "../../slice-types/captioned-image/factory";

export const sliceModelFactory = Factory.define<SliceModelFragment>(() => {
  const captionedImage = captionedImageSliceFactory.build();
  const slice: SliceModelFragment = {
    __typename: "Case_studyBodyCaptionedimageslicetype",
    " $fragmentRefs": {
      CaptionedImageSliceTypeFragment: captionedImage,
    },
  };

  return slice;
});
