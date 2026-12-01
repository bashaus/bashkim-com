import { Metadata } from "next";
import { notFound } from "next/navigation";

import HomePageLockup from "@/domains/home-page/lockups/HomePageLockup";
import { getHomePage } from "@/domains/home-page/queries/get-home-page";
import { getLocaleFromPath } from "@/i18n/determine-locale/path/get";
import { locales } from "@/i18n/locale";
import { getPathname } from "@/i18n/navigation";
import { pathAsUrl } from "@/libraries/app/path-as-url";

export const generateStaticParams = async () => {
  return locales.map((locale) => ({ locale }));
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromPath().catch(() => notFound());

  const result = await getHomePage();
  const homePage = result.data?.homePage.edges?.[0]?.node;
  if (!homePage) {
    throw new Error("Edge not found");
  }

  return {
    title: homePage.meta_title,
    description: homePage.meta_description,
    alternates: {
      canonical: pathAsUrl(getPathname({ href: "/", locale })),
    },
  };
}

export default async function HomePage() {
  return <HomePageLockup />;
}
