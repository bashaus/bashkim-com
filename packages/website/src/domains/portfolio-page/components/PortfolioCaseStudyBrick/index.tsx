import {
  CaseStudyDetailsModel,
  FragmentType,
  getFragmentData,
} from "@bashkim-com/prismic-dal";
import Image from "next/image";

import { Link } from "@/i18n/navigation";

import * as S from "./styles";

export type PortfolioCaseStudyBrickProps = Readonly<{
  caseStudy: FragmentType<typeof CaseStudyDetailsModel>;
}>;

export default function PortfolioCaseStudyBrick({
  caseStudy,
}: PortfolioCaseStudyBrickProps) {
  const caseStudyData = getFragmentData(CaseStudyDetailsModel, caseStudy);
  return (
    <Link
      href={{
        pathname: "/portfolio/[caseStudySlug]",
        params: {
          caseStudySlug: caseStudyData._meta.uid ?? "",
        },
      }}
    >
      <S.Container>
        <S.Icon>
          <Image
            src={caseStudyData.image_icon.url}
            alt={caseStudyData.meta_title ?? ""}
            width={caseStudyData.image_icon.dimensions.width}
            height={caseStudyData.image_icon.dimensions.height}
            style={{ width: 64, height: 64, borderRadius: "50%" }}
          />
        </S.Icon>

        <S.Text
          primary={caseStudyData.meta_title ?? ""}
          secondary={caseStudyData.meta_description ?? ""}
        />
      </S.Container>
    </Link>
  );
}
