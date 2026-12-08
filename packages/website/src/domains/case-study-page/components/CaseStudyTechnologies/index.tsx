import {
  CaseStudyInfoTechnologyModelFragmentDoc,
  CaseStudyPageModel,
  FragmentType,
  getFragmentData,
  TechnologyModelFragmentDoc,
} from "@bashkim-com/prismic-dal";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import * as S from "./styles";

export type CaseStudyTechnologiesProps = Readonly<{
  caseStudy: FragmentType<typeof CaseStudyPageModel>;
}>;

export default function CaseStudyTechnologies({
  caseStudy,
}: CaseStudyTechnologiesProps) {
  const caseStudyData = getFragmentData(CaseStudyPageModel, caseStudy);
  if (!caseStudyData.info_technologies) {
    return null;
  }

  return (
    <Container>
      <Typography variant="h4" component="h2" gutterBottom>
        Key technologies
      </Typography>

      <S.Technologies>
        {caseStudyData.info_technologies.map((infoTechnologyRef) => {
          const info_technology = getFragmentData(
            CaseStudyInfoTechnologyModelFragmentDoc,
            infoTechnologyRef,
          );
          if (!info_technology.info_technology) {
            return null;
          }

          const technology = getFragmentData(
            TechnologyModelFragmentDoc,
            info_technology.info_technology,
          );
          const name = technology.technology_name;
          const icon = technology.technology_icon;

          return (
            <S.Technology key={name}>
              <S.TechnologyIcon
                width={icon.dimensions.width}
                height={icon.dimensions.height}
                src={icon.url}
                alt={name ?? ""}
              />
              <S.TechnologyName>{name}</S.TechnologyName>
            </S.Technology>
          );
        })}
      </S.Technologies>
    </Container>
  );
}
