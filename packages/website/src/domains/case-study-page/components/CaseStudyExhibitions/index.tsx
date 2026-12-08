import ExhibitionSlice from "@bashkim-com/design-system/ExhibitionSlice";
import SubtitlePartial from "@bashkim-com/design-system/SubtitlePartial";
import {
  ExhibitionSliceType,
  FragmentType,
  getFragmentData,
} from "@bashkim-com/prismic-dal";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

export type CaseStudyExhibitionsProps = Readonly<{
  slices: Array<FragmentType<typeof ExhibitionSliceType>>;
}>;

export default function CaseStudyExhibitions({
  slices = [],
}: CaseStudyExhibitionsProps) {
  if (!slices.length) {
    return null;
  }

  return (
    <>
      <SubtitlePartial title="Exhibitions" />
      <Container>
        <Grid container>
          {slices.map((sliceRef) => {
            const slice = getFragmentData(ExhibitionSliceType, sliceRef);
            return (
              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 3 }}
                key={JSON.stringify(slice)}
              >
                <ExhibitionSlice slice={slice} />
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </>
  );
}
