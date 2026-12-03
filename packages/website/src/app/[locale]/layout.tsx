import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import type { PropsWithChildren, ReactNode } from "react";

import { isLocale, Locale } from "@/i18n/locale";
import SiteLayout from "@/layouts/SiteLayout";

export type RootLayoutProps = Readonly<
  PropsWithChildren<{
    socialModals: ReactNode;
    params: Promise<{
      locale: Locale;
    }>;
  }>
>;

export default async function RootLayout({
  children,
  params,
  socialModals,
}: RootLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <NextIntlClientProvider locale={locale} key={locale}>
      <AppRouterCacheProvider>
        <SiteLayout>
          {children}
          {socialModals}
        </SiteLayout>
      </AppRouterCacheProvider>
    </NextIntlClientProvider>
  );
}
