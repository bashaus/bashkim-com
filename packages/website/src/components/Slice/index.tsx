import {
  CaptionedImageSliceType,
  CaptionedMagazineSliceType,
  CaptionedScreenshotsSliceType,
  CaptionedVideoSliceType,
  CarouselImagesSliceType,
  CarouselPhonesSliceType,
  FragmentType,
  FullTextSliceType,
  getFragmentData,
  GridEmbedSliceType,
  GridVideoSliceType,
  NewspaperSliceType,
  SliceModel,
  SubtitleSliceType,
} from "@bashkim-com/prismic-dal";
import dynamic from "next/dynamic";
import { ComponentType } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SliceTypeComponentMap: Record<string, ComponentType<any>> = {
  Case_studyBodyCaptionedimageslicetype: dynamic(
    () => import("@bashkim-com/design-system/CaptionedImageSlice"),
  ),

  Case_studyBodyCaptionedmagazineslicetype: dynamic(
    () => import("@bashkim-com/design-system/CaptionedMagazineSlice"),
  ),

  Case_studyBodyCaptionedscreenshotsslicetype: dynamic(
    () => import("@bashkim-com/design-system/CaptionedScreenshotsSlice"),
  ),

  Case_studyBodyCaptionedvideoslicetype: dynamic(
    () => import("@bashkim-com/design-system/CaptionedVideoSlice"),
  ),

  Case_studyBodyCarouselimagesslicetype: dynamic(
    () => import("@bashkim-com/design-system/CarouselImagesSlice"),
  ),

  Case_studyBodyCarouselphonesslicetype: dynamic(
    () => import("@bashkim-com/design-system/CarouselPhonesSlice"),
  ),

  Case_studyBodyFulltextslicetype: dynamic(
    () => import("@bashkim-com/design-system/FullTextSlice"),
  ),

  Case_studyBodyGridembedslicetype: dynamic(
    () => import("@bashkim-com/design-system/GridEmbedSlice"),
  ),

  Case_studyBodyGridvideoslicetype: dynamic(
    () => import("@bashkim-com/design-system/GridVideoSlice"),
  ),

  Case_studyBodyNewspaperslicetype: dynamic(
    () => import("@bashkim-com/design-system/NewspaperSlice"),
  ),

  Case_studyBodySubtitleslicetype: dynamic(
    () => import("@bashkim-com/design-system/SubtitleSlice"),
  ),
};

export type SliceProps = Readonly<{
  slice: FragmentType<typeof SliceModel>;
}>;

function getSliceData(slice: FragmentType<typeof SliceModel>) {
  const sliceData = getFragmentData(SliceModel, slice);

  switch (sliceData.__typename) {
    case "Case_studyBodyCaptionedimageslicetype":
      return getFragmentData(CaptionedImageSliceType, sliceData);
    case "Case_studyBodyCaptionedmagazineslicetype":
      return getFragmentData(CaptionedMagazineSliceType, sliceData);
    case "Case_studyBodyCaptionedscreenshotsslicetype":
      return getFragmentData(CaptionedScreenshotsSliceType, sliceData);
    case "Case_studyBodyCaptionedvideoslicetype":
      return getFragmentData(CaptionedVideoSliceType, sliceData);
    case "Case_studyBodyCarouselimagesslicetype":
      return getFragmentData(CarouselImagesSliceType, sliceData);
    case "Case_studyBodyCarouselphonesslicetype":
      return getFragmentData(CarouselPhonesSliceType, sliceData);
    case "Case_studyBodyFulltextslicetype":
      return getFragmentData(FullTextSliceType, sliceData);
    case "Case_studyBodyGridembedslicetype":
      return getFragmentData(GridEmbedSliceType, sliceData);
    case "Case_studyBodyGridvideoslicetype":
      return getFragmentData(GridVideoSliceType, sliceData);
    case "Case_studyBodyNewspaperslicetype":
      return getFragmentData(NewspaperSliceType, sliceData);
    case "Case_studyBodySubtitleslicetype":
      return getFragmentData(SubtitleSliceType, sliceData);
    default:
      return null;
  }
}

export default function Slice(props: SliceProps) {
  const { slice } = props;
  const sliceData = getSliceData(slice);

  if (!sliceData?.type) {
    return null;
  }

  const SliceTypeComponent = SliceTypeComponentMap[sliceData.__typename];
  return <SliceTypeComponent slice={sliceData} />;
}
