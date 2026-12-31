"use client";

import HeaderDesktop from "@/components/HeaderDesktop";
import HeaderIntersection from "@/components/HeaderIntersection";
import HeaderMobile from "@/components/HeaderMobile";
import Page from "@/components/Page";
import { useCookiesToast } from "@/domains/cookies-page/hooks/use-cookies-toast";
import HomeFeatured from "@/domains/home-page/components/HomeFeatured";
import HomeHello from "@/domains/home-page/components/HomeHello";
import HomeOpenSource from "@/domains/home-page/components/HomeOpenSource";

export default function HomePageLockup() {
  useCookiesToast();

  return (
    <Page>
      <HeaderMobile />
      <HomeHello />
      <HeaderIntersection variant="sticky" />
      <HeaderDesktop variant="base" />
      <HomeOpenSource />
      <HomeFeatured />
    </Page>
  );
}
