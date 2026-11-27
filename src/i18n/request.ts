
import { locale as getRootLocale } from "next/root-params";
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { routing } from "./routing";

import enMessages from "../../messages/en.json";
import arMessages from "../../messages/ar.json";

const messages = {
  en: enMessages,
  ar: arMessages,
};

export default getRequestConfig(async () => {
  const requestedLocale = await getRootLocale();

  if (!hasLocale(routing.locales, requestedLocale)) {
    notFound();
  }

  return {
    locale: requestedLocale,
    messages: messages[requestedLocale],
  };
});
