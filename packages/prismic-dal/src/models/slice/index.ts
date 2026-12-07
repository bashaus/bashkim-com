import { graphql } from "../../gql";

export const SliceModel = graphql(`
  fragment SliceModel on Case_studyBody {
    __typename
    ...CaptionedImageSliceType
    ...CaptionedMagazineSliceType
    ...CaptionedScreenshotsSliceType
    ...CaptionedVideoSliceType
    ...CarouselImagesSliceType
    ...CarouselPhonesSliceType
    ...FullTextSliceType
    ...GridEmbedSliceType
    ...GridVideoSliceType
    ...NewspaperSliceType
    ...SubtitleSliceType
  }
`);
