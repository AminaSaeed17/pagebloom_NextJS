
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Supported languages
  locales: ["en", "ar"],

  // Default language
  defaultLocale: "en",

  // Always include locale in the URL
  localePrefix: "always",
});
