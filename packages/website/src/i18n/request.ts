import type { AbstractIntlMessages } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { getLocaleFromPath } from "@/i18n/determine-locale/path/get";
import { defaultLocale, Locale } from "@/i18n/locale";

type MessageLoader = () => Promise<{ default: AbstractIntlMessages }>;

const messageBanks: Record<Locale, MessageLoader> = {
  [Locale.CA]: () => import("@bashkim-com/website-i18n/ca"),
  [Locale.EN]: () => import("@bashkim-com/website-i18n/en"),
  [Locale.ES]: () => import("@bashkim-com/website-i18n/es"),
};

export default getRequestConfig(async () => {
  const locale = await getLocaleFromPath().catch(() => defaultLocale);
  const loadMessages = messageBanks[locale] ?? messageBanks[defaultLocale];
  const messages = (await loadMessages()).default;
  return { locale, messages };
});
