import { at, defineMigration, set, unset } from "sanity/migrate";

export default defineMigration({
  title: "Remplacer toAdopt par status",
  documentTypes: ["animal"],

  migrate: {
    document(doc) {
      const operations = [];

      if (doc.toAdopt === true && !doc.status) {
        operations.push(at("status", set("adoption")));
      }

      if ("toAdopt" in doc) {
        operations.push(at("toAdopt", unset()));
      }

      return operations;
    },
  },
});