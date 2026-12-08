import CollaboratorSlice from "@bashkim-com/design-system/CollaboratorSlice";
import SubtitlePartial from "@bashkim-com/design-system/SubtitlePartial";
import {
  CollaboratorSliceType,
  FragmentType,
  getFragmentData,
} from "@bashkim-com/prismic-dal";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import ListItemText from "@mui/material/ListItemText";

export type CaseStudyCollaboratorsProps = Readonly<{
  myRole?: string;
  slices: Array<FragmentType<typeof CollaboratorSliceType>>;
}>;

export default function CaseStudyCollaborators({
  slices,
  myRole,
}: CaseStudyCollaboratorsProps) {
  if (!slices.length) {
    return null;
  }

  return (
    <>
      <SubtitlePartial title="Collaborators" />
      <Container>
        <Grid container rowSpacing={1} columnSpacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 3 }}>
            <ListItemText
              primary={<Link href="/">Bashkim Isai</Link>}
              secondary={myRole}
            />
          </Grid>

          {slices.map((sliceRef) => {
            const slice = getFragmentData(CollaboratorSliceType, sliceRef);
            return (
              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 3 }}
                key={JSON.stringify(slice)}
              >
                <CollaboratorSlice slice={slice} />
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </>
  );
}
