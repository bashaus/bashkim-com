"use client";

import PageHeaderPartial from "@bashkim-com/design-system/PageHeaderPartial";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";

import Header from "@/components/Header";
import HeaderActionHome from "@/components/HeaderActionHome";
import Page from "@/components/Page";

export default function NotFoundPageLockup() {
  const t = useTranslations("NotFoundPageLockup");

  return (
    <Page>
      <Header backButton={<HeaderActionHome />} />
      <PageHeaderPartial>
        <Typography variant="h2" component="h1" gutterBottom>
          {t("title")}
        </Typography>

        <Typography variant="h5" component="p">
          {t("description")}
        </Typography>
      </PageHeaderPartial>
    </Page>
  );
}
