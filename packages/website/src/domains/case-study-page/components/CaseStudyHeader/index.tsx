import Group from "@bashkim-com/design-system/Group";
import PageHeaderPartial from "@bashkim-com/design-system/PageHeaderPartial";
import TitlePartial from "@bashkim-com/design-system/TitlePartial";
import {
  CaseStudyPageModel,
  FragmentType,
  getFragmentData,
} from "@bashkim-com/prismic-dal";
import Stack from "@mui/material/Stack";
import Image from "next/image";

import CaseStudyDetails from "@/domains/case-study-page/components/CaseStudyDetails";
import CaseStudyOutcomes from "@/domains/case-study-page/components/CaseStudyOutcomes";
import CaseStudyTechnologies from "@/domains/case-study-page/components/CaseStudyTechnologies";

export type CaseStudyHeaderProps = Readonly<{
  caseStudy: FragmentType<typeof CaseStudyPageModel>;
}>;

export default function CaseStudyHeader({ caseStudy }: CaseStudyHeaderProps) {
  const caseStudyData = getFragmentData(CaseStudyPageModel, caseStudy);

  return (
    <>
      <PageHeaderPartial
        imageDesktop={caseStudyData.image_header_desktop?.url}
        imageMobile={caseStudyData.image_header_mobile?.url}
      />

      <Group>
        <TitlePartial
          title={caseStudyData.meta_title}
          subtitle={caseStudyData.meta_description}
          image={
            <Image
              src={caseStudyData.image_icon.url}
              alt={caseStudyData.image_icon.alt ?? ""}
              width={caseStudyData.image_icon.dimensions.width}
              height={caseStudyData.image_icon.dimensions.height}
            />
          }
        />
      </Group>

      <Group design="alternate">
        <Stack spacing={10}>
          <CaseStudyTechnologies caseStudy={caseStudy} />
          <CaseStudyDetails caseStudy={caseStudy} />
          <CaseStudyOutcomes caseStudy={caseStudy} />
        </Stack>
      </Group>
    </>
  );
}
