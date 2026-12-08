import { PlopTypes } from "@turbo/gen";

export function websiteI18NAction(): Array<PlopTypes.ActionType> {
  return [
    {
      type: "add",
      path: "{{ turbo.paths.root }}/packages/website-i18n/.env",
      templateFile: "templates/packages/website-i18n/.env.hbs",
      force: true,
    },
  ];
}
