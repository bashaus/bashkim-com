import { Metadata } from "next";
import { notFound } from "next/navigation";

import AboutPageLockup from "@/domains/about-page/lockups/AboutPageLockup";
import { getLocaleFromPath } from "@/i18n/determine-locale/path/get";
import { getPathname } from "@/i18n/navigation";
import { pathAsUrl } from "@/libraries/app/path-as-url";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromPath().catch(() => notFound());

  return {
    title: "About",
    description: "Information on the work history of Bashkim Isai",
    alternates: {
      canonical: pathAsUrl(getPathname({ href: "/about", locale })),
    },
  };
}

export default async function AboutPage() {
  return <AboutPageLockup />;
}
