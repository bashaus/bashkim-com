import AccoladeSlice from "@bashkim-com/design-system/AccoladeSlice";
import SubtitlePartial from "@bashkim-com/design-system/SubtitlePartial";
import {
  AccoladeSliceType,
  FragmentType,
  getFragmentData,
} from "@bashkim-com/prismic-dal";

export type CaseStudyAccoladesProps = Readonly<{
  slices: Array<FragmentType<typeof AccoladeSliceType>>;
}>;

export default function CaseStudyAccolades({
  slices = [],
}: CaseStudyAccoladesProps) {
  if (!slices.length) {
    return null;
  }

  return (
    <>
      <SubtitlePartial title="Accolades" />
      <div>
        {slices.map((sliceRef) => {
          const slice = getFragmentData(AccoladeSliceType, sliceRef);
          return <AccoladeSlice slice={slice} key={JSON.stringify(slice)} />;
        })}
      </div>
    </>
  );
}
