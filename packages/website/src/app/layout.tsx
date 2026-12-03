import { SpeedInsights } from "@vercel/speed-insights/next";
import { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { PropsWithChildren } from "react";

import GoogleAnalyticsTag from "@/components/GoogleAnalyticsTag";

export type RootLayoutProps = Readonly<PropsWithChildren>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("RootLayout");

  return {
    title: {
      default: t("titleDefault"),
      template: t("titleTemplate"),
    },
  };
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const locale = await getLocale();

  return (
    <html lang={locale} dir="ltr">
      <GoogleAnalyticsTag />
      <body>{children}</body>
      <SpeedInsights />
    </html>
  );
}
