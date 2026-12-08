import {
  getFragmentData,
  GridEmbedSliceTypeFieldFragmentDoc,
  GridEmbedSliceTypeFragment,
} from "@bashkim-com/prismic-dal";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

export type GridEmbedSliceProps = Readonly<{
  slice: GridEmbedSliceTypeFragment;
}>;

export default function GridEmbedSlice({ slice }: GridEmbedSliceProps) {
  const fields = slice.fields?.map((field) =>
    getFragmentData(GridEmbedSliceTypeFieldFragmentDoc, field),
  );
  if (!fields) {
    return null;
  }

  return (
    <Container>
      <Grid container rowSpacing={1} columnSpacing={2}>
        {fields.map((field) => {
          const { grid_embed_slice_type_embed: embed } = field;
          return (
            <Grid
              size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 4 }}
              key={JSON.stringify(embed)}
            >
              <div
                suppressHydrationWarning
                // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml
                dangerouslySetInnerHTML={{ __html: embed?.html ?? "" }}
              />
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}
