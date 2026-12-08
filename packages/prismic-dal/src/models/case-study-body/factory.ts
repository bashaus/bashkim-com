import { Factory } from "fishery";

import { makeFragmentData } from "../../fragment-data";
import {
  CaseStudyBodyModelFragment,
  SliceModelFragment,
  SliceModelFragmentDoc,
} from "../../gql/graphql";
import { captionedImageSliceFactory } from "../../slice-types/captioned-image/factory";
import { captionedMagazineSliceFactory } from "../../slice-types/captioned-magazine/factory";
import { captionedScreenshotsSliceFactory } from "../../slice-types/captioned-screenshots/factory";
import { captionedVideoSliceFactory } from "../../slice-types/captioned-video/factory";
import { carouselImagesSliceFactory } from "../../slice-types/carousel-images/factory";
import { carouselPhonesSliceFactory } from "../../slice-types/carousel-phones/factory";
import { fullTextSliceFactory } from "../../slice-types/full-text/factory";
import { gridEmbedSliceFactory } from "../../slice-types/grid-embed/factory";
import { gridVideoSliceFactory } from "../../slice-types/grid-video/factory";
import { newspaperSliceFactory } from "../../slice-types/newspaper/factory";
import { subtitleSliceFactory } from "../../slice-types/subtitle/factory";

export const caseStudyBodyModelFactory =
  Factory.define<CaseStudyBodyModelFragment>(() => {
    const slices: Array<SliceModelFragment> = [
      {
        __typename: "Case_studyBodyCaptionedimageslicetype",
        " $fragmentRefs": {
          CaptionedImageSliceTypeFragment: captionedImageSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyCaptionedmagazineslicetype",
        " $fragmentRefs": {
          CaptionedMagazineSliceTypeFragment:
            captionedMagazineSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyCaptionedscreenshotsslicetype",
        " $fragmentRefs": {
          CaptionedScreenshotsSliceTypeFragment:
            captionedScreenshotsSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyCaptionedvideoslicetype",
        " $fragmentRefs": {
          CaptionedVideoSliceTypeFragment: captionedVideoSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyCarouselimagesslicetype",
        " $fragmentRefs": {
          CarouselImagesSliceTypeFragment: carouselImagesSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyCarouselphonesslicetype",
        " $fragmentRefs": {
          CarouselPhonesSliceTypeFragment: carouselPhonesSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyFulltextslicetype",
        " $fragmentRefs": {
          FullTextSliceTypeFragment: fullTextSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyGridembedslicetype",
        " $fragmentRefs": {
          GridEmbedSliceTypeFragment: gridEmbedSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyGridvideoslicetype",
        " $fragmentRefs": {
          GridVideoSliceTypeFragment: gridVideoSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodyNewspaperslicetype",
        " $fragmentRefs": {
          NewspaperSliceTypeFragment: newspaperSliceFactory.build(),
        },
      },
      {
        __typename: "Case_studyBodySubtitleslicetype",
        " $fragmentRefs": {
          SubtitleSliceTypeFragment: subtitleSliceFactory.build(),
        },
      },
    ];

    return {
      __typename: "Case_study",
      body: slices.map((slice) =>
        makeFragmentData(slice, SliceModelFragmentDoc),
      ),
    };
  });
