import { defineParameterType } from "@cucumber/cucumber";

defineParameterType({
  name: "text",
  regexp: /"[^"]*"/,
  transformer: (value) => value.slice(1, -1),
});
