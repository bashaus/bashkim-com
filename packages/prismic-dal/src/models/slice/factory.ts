import { Factory } from "fishery";

import { SliceModelFragment } from "../../gql/graphql";
import { captionedImageSliceFactory } from "../../slice-types/captioned-image/factory";

export const sliceModelFactory = Factory.define<SliceModelFragment>(() => {
  return captionedImageSliceFactory.build();
});
