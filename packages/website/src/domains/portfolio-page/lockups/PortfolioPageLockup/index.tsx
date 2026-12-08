"use client";

import Group from "@bashkim-com/design-system/Group";
import PageHeaderPartial from "@bashkim-com/design-system/PageHeaderPartial";
import {
  FragmentType,
  getFragmentData,
  PortfolioCategorySliceType,
  PortfolioCategorySliceTypePrimary,
  PortfolioPageModel,
} from "@bashkim-com/prismic-dal";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { Fragment } from "react";

import Header from "@/components/Header";
import HeaderActionHome from "@/components/HeaderActionHome";
import Page from "@/components/Page";
import headerDesktopImage from "@/domains/portfolio-page/assets/header-desktop.jpg";
import PortfolioCategory from "@/domains/portfolio-page/components/PortfolioCategory";
import PortfolioFeaturedCaseStudies from "@/domains/portfolio-page/components/PortfolioFeaturedCaseStudies";

type PortfolioPageProps = Readonly<{
  portfolioPage: FragmentType<typeof PortfolioPageModel>;
}>;

export default function PortfolioPageLockup({
  portfolioPage,
}: PortfolioPageProps) {
  const portfolioPageData = getFragmentData(PortfolioPageModel, portfolioPage);
  const {
    meta_title: metaTitle,
    meta_description: metaDescription,
    featured,
    portfolio_categories: portfolioCategories,
  } = portfolioPageData;

  return (
    <Page>
      <Header backButton={<HeaderActionHome />} />
      <PageHeaderPartial
        imageDesktop={headerDesktopImage.src}
        imageMobile={headerDesktopImage.src}
      >
        <Typography variant="h2" component="h1">
          {metaTitle}
        </Typography>

        <Typography variant="h5">{metaDescription}</Typography>
      </PageHeaderPartial>

      {featured && (
        <Group>
          <Container>
            <Typography variant="h4" component="h2">
              Featured case studies
            </Typography>
          </Container>
          <PortfolioFeaturedCaseStudies featured={featured} />
        </Group>
      )}

      {portfolioCategories?.map((portfolioCategory) => {
        const category = getFragmentData(
          PortfolioCategorySliceType,
          portfolioCategory,
        );
        const categorySlug = getFragmentData(
          PortfolioCategorySliceTypePrimary,
          category.primary,
        )?.portfolio_category_slug;

        return (
          <Fragment key={categorySlug}>
            <Divider />
            <Group id={categorySlug ?? undefined}>
              <PortfolioCategory portfolioCategory={portfolioCategory} />
            </Group>
          </Fragment>
        );
      })}
    </Page>
  );
}
