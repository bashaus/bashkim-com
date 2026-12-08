import RichTextFormatter from "@bashkim-com/design-system/RichTextFormatter";
import {
  CarouselImagesSliceTypeFieldFragmentDoc,
  CarouselImagesSliceTypeFragment,
  getFragmentData,
} from "@bashkim-com/prismic-dal";
import Image from "next/image";

import Carousel from "../../carousel/Carousel";
import CarouselImage from "../../carousel/CarouselImage";
import FullImagePartial from "../../partials/FullImagePartial";

export type CarouselImagesSliceProps = Readonly<{
  slice: CarouselImagesSliceTypeFragment;
}>;

export default function CarouselImagesSlice({
  slice,
}: CarouselImagesSliceProps) {
  const fields = slice.fields?.map((field) =>
    getFragmentData(CarouselImagesSliceTypeFieldFragmentDoc, field),
  );
  if (!fields) {
    return null;
  }

  return (
    <FullImagePartial>
      <Carousel>
        {fields.map((field) => {
          const {
            carousel_images_slice_type_caption: caption,
            carousel_images_slice_type_image: image,
          } = field;

          if (!image) {
            return null;
          }

          return (
            <CarouselImage
              key={image.url}
              figure={
                <Image
                  src={image.url}
                  alt={image.alt ?? ""}
                  width={image.dimensions.width}
                  height={image.dimensions.height}
                />
              }
            >
              <RichTextFormatter field={caption} />
            </CarouselImage>
          );
        })}
      </Carousel>
    </FullImagePartial>
  );
}
