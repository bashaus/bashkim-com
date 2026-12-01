import type { Metadata } from "next";
import { notFound } from "next/navigation";

import SourcePageLockup from "@/domains/source-page/lockups/SourcePageLockup";
import { getLocaleFromPath } from "@/i18n/determine-locale/path/get";
import { locales } from "@/i18n/locale";
import { getPathname } from "@/i18n/navigation";
import { pathAsUrl } from "@/libraries/app/path-as-url";

export const generateStaticParams = async () => {
  return locales.map((locale) => ({ locale }));
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromPath().catch(() => notFound());

  return {
    title: "Source",
    description: "See how this website has been put together",
    alternates: {
      canonical: pathAsUrl(getPathname({ href: "/source", locale })),
    },
  };
}

export default async function SourcePage() {
  return <SourcePageLockup />;
}
