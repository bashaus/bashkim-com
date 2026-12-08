import RichTextFormatter from "@bashkim-com/design-system/RichTextFormatter";
import SubtitlePartial from "@bashkim-com/design-system/SubtitlePartial";
import {
  CaseStudyDetailsModel,
  FragmentType,
  getFragmentData,
  PortfolioCategorySliceType,
  PortfolioCategorySliceTypeField,
  PortfolioCategorySliceTypePrimary,
} from "@bashkim-com/prismic-dal";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

import PortfolioCaseStudyBrick from "@/domains/portfolio-page/components/PortfolioCaseStudyBrick";

function isCaseStudyDetailsRef(
  value: unknown,
): value is FragmentType<typeof CaseStudyDetailsModel> {
  return (
    typeof value === "object" &&
    value !== null &&
    "__typename" in value &&
    value.__typename === "Case_study"
  );
}

export type PortfolioCategoryProps = Readonly<{
  portfolioCategory: FragmentType<typeof PortfolioCategorySliceType>;
}>;

export default function PortfolioCategory({
  portfolioCategory,
}: PortfolioCategoryProps) {
  const category = getFragmentData(
    PortfolioCategorySliceType,
    portfolioCategory,
  );
  const { fields } = category;
  const {
    portfolio_category_title: title,
    portfolio_category_description: description,
  } =
    getFragmentData(PortfolioCategorySliceTypePrimary, category.primary) ?? {};

  return (
    <>
      <SubtitlePartial
        title={<RichTextFormatter field={title} />}
        subtitle={<RichTextFormatter field={description} />}
      />

      {fields && (
        <Container>
          <Grid container columnSpacing={2}>
            {fields.map((fieldRef) => {
              const { portfolio_category_case_study: caseStudyRef } =
                getFragmentData(PortfolioCategorySliceTypeField, fieldRef);

              if (!isCaseStudyDetailsRef(caseStudyRef)) {
                return null;
              }

              const caseStudy = getFragmentData(
                CaseStudyDetailsModel,
                caseStudyRef,
              );

              return (
                <Grid
                  size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 4 }}
                  key={caseStudy._meta.uid}
                >
                  <PortfolioCaseStudyBrick caseStudy={caseStudyRef} />
                </Grid>
              );
            })}
          </Grid>
        </Container>
      )}
    </>
  );
}
