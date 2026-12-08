"use client";

import Group from "@bashkim-com/design-system/Group";
import {
  CaseStudyBodyModel,
  CaseStudyPageModel,
  FragmentType,
  getFragmentData,
} from "@bashkim-com/prismic-dal";

import Header from "@/components/Header";
import HeaderActionPortfolio from "@/components/HeaderActionPortfolio";
import Page from "@/components/Page";
import Slice from "@/components/Slice";
import CaseStudyAccolades from "@/domains/case-study-page/components/CaseStudyAccolades";
import CaseStudyCollaborators from "@/domains/case-study-page/components/CaseStudyCollaborators";
import CaseStudyExhibitions from "@/domains/case-study-page/components/CaseStudyExhibitions";
import CaseStudyHeader from "@/domains/case-study-page/components/CaseStudyHeader";

export type CaseStudyPageProps = Readonly<{
  caseStudyPage: FragmentType<typeof CaseStudyPageModel>;
  caseStudyBody: FragmentType<typeof CaseStudyBodyModel>;
}>;

export default function CaseStudyPageLockup({
  caseStudyPage,
  caseStudyBody,
}: CaseStudyPageProps) {
  const caseStudyPageData = getFragmentData(CaseStudyPageModel, caseStudyPage);
  const { body } = getFragmentData(CaseStudyBodyModel, caseStudyBody);
  const {
    accolades: accoladeSlices,
    collaborators: collaboratorSlices,
    exhibitions: exhibitionSlices,
  } = caseStudyPageData;

  return (
    <Page>
      <Header backButton={<HeaderActionPortfolio />} />
      <article itemScope itemType="https://schema.org/CreativeWork">
        <CaseStudyHeader caseStudy={caseStudyPage} />

        <Group>
          {body?.map((slice) => (
            <Slice slice={slice} key={JSON.stringify(slice)} />
          ))}
        </Group>

        {(exhibitionSlices ?? []).length > 0 && (
          <Group design="alternate">
            <CaseStudyExhibitions slices={exhibitionSlices ?? []} />
          </Group>
        )}

        {(accoladeSlices ?? []).length > 0 && (
          <Group design="alternate">
            <CaseStudyAccolades slices={accoladeSlices ?? []} />
          </Group>
        )}

        {(collaboratorSlices ?? []).length > 0 && (
          <Group design="alternate">
            <CaseStudyCollaborators
              myRole={caseStudyPageData.info_role ?? undefined}
              slices={collaboratorSlices ?? []}
            />
          </Group>
        )}
      </article>
    </Page>
  );
}
