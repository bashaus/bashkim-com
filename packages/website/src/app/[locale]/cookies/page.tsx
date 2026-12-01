import { Metadata } from "next";
import { notFound } from "next/navigation";

import CookiesPageLockup from "@/domains/cookies-page/lockups/CookiesPageLockup";
import { getLocaleFromPath } from "@/i18n/determine-locale/path/get";
import { getPathname } from "@/i18n/navigation";
import { pathAsUrl } from "@/libraries/app/path-as-url";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromPath().catch(() => notFound());

  return {
    title: "Cookie policy",
    description: "How your personal information is used on this website",
    alternates: {
      canonical: pathAsUrl(getPathname({ href: "/cookies", locale })),
    },
  };
}

export default async function CookiesPage() {
  return <CookiesPageLockup />;
}
