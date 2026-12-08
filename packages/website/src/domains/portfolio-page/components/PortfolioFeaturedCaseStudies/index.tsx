import RichTextFormatter from "@bashkim-com/design-system/RichTextFormatter";
import {
  FragmentType,
  getFragmentData,
  MetaModelFragmentDoc,
  PortfolioPageFeaturedModel,
} from "@bashkim-com/prismic-dal";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";

import { Link } from "@/i18n/navigation";

import * as S from "./styles";

export type PortfolioFeaturedCaseStudiesProps = Readonly<{
  featured: Array<FragmentType<typeof PortfolioPageFeaturedModel>>;
}>;

export default function PortfolioFeaturedCaseStudies({
  featured,
}: PortfolioFeaturedCaseStudiesProps) {
  return (
    <Container>
      <Grid container spacing={2}>
        {featured.map((featureRef) => {
          const feature = getFragmentData(
            PortfolioPageFeaturedModel,
            featureRef,
          );

          const {
            featured_title: title,
            featured_description: description,
            featured_case_study: caseStudy,
          } = feature;

          if (!caseStudy) {
            return null;
          }

          const meta = getFragmentData(MetaModelFragmentDoc, caseStudy._meta);

          return (
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3, xl: 3 }} key={meta.id}>
              <Stack
                sx={{
                  display: "flex",
                  flexDirection: "column",
                }}
                spacing={2}
              >
                <RichTextFormatter field={title} />

                <Link
                  href={{
                    pathname: "/portfolio/[caseStudySlug]",
                    params: {
                      caseStudySlug: meta.uid ?? "",
                    },
                  }}
                >
                  <Card variant="outlined">
                    <CardActionArea>
                      <CardHeader
                        avatar={
                          <S.Icon>
                            <Image
                              src={caseStudy.image_icon.url}
                              alt={caseStudy.image_icon.alt ?? ""}
                              width={caseStudy.image_icon.dimensions.width}
                              height={caseStudy.image_icon.dimensions.height}
                            />
                          </S.Icon>
                        }
                        title={caseStudy.meta_title ?? ""}
                      />

                      <CardMedia
                        component="img"
                        height="194"
                        image={caseStudy.image_poster.url}
                      />

                      <CardContent>
                        <Typography>
                          {caseStudy.meta_description ?? ""}
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Link>

                <RichTextFormatter field={description} />
              </Stack>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}
