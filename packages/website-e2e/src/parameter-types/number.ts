import { defineParameterType } from "@cucumber/cucumber";

defineParameterType({
  name: "number",
  regexp: /\d+/,
  transformer: (value) => Number(value),
});
