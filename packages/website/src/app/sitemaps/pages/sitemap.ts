import {
  getFragmentData,
  GetSitemapPages,
  MetaModelFragmentDoc,
  SitemapHomePageModel,
  SitemapPortfolioPageModel,
} from "@bashkim-com/prismic-dal";
import { MetadataRoute } from "next";

import { locales } from "@/i18n/locale";
import { getPathname } from "@/i18n/navigation";
import { sitemapFileSchema } from "@/libraries/app/sitemap";
import { apolloClient } from "@/libraries/prismic/client";

export default async function PagesSitemap(): Promise<MetadataRoute.Sitemap> {
  const urlset: MetadataRoute.Sitemap = [];

  const getSitemapPagesResult = await apolloClient.query({
    query: GetSitemapPages,
  });

  const homePageRef = getSitemapPagesResult.data?.homePage.edges?.[0]?.node;
  if (homePageRef) {
    const homePage = getFragmentData(SitemapHomePageModel, homePageRef);
    const meta = getFragmentData(MetaModelFragmentDoc, homePage._meta);
    urlset.push(
      await sitemapFileSchema.parseAsync({
        lastModified: meta.lastPublicationDate,
        changeFrequency: homePage.sitemap_changefreq,
        priority: homePage.sitemap_priority,
        paths: Object.fromEntries(
          locales.map((locale) => [locale, getPathname({ href: "/", locale })]),
        ),
      }),
    );
  }

  const portfolioPageRef =
    getSitemapPagesResult.data?.portfolioPage.edges?.[0]?.node;

  if (portfolioPageRef) {
    const portfolioPage = getFragmentData(
      SitemapPortfolioPageModel,
      portfolioPageRef,
    );
    const meta = getFragmentData(MetaModelFragmentDoc, portfolioPage._meta);
    urlset.push(
      await sitemapFileSchema.parseAsync({
        lastModified: meta.lastPublicationDate,
        changeFrequency: portfolioPage.sitemap_changefreq,
        priority: portfolioPage.sitemap_priority,
        paths: Object.fromEntries(
          locales.map((locale) => [
            locale,
            getPathname({ href: "/portfolio", locale }),
          ]),
        ),
      }),
    );
  }

  urlset.push(
    await sitemapFileSchema.parseAsync({
      priority: 1,
      paths: Object.fromEntries(
        locales.map((locale) => [
          locale,
          getPathname({ href: "/about", locale }),
        ]),
      ),
    }),

    await sitemapFileSchema.parseAsync({
      priority: 0.1,
      paths: Object.fromEntries(
        locales.map((locale) => [
          locale,
          getPathname({ href: "/cookies", locale }),
        ]),
      ),
    }),
  );

  return urlset;
}
