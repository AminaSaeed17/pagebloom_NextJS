
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = locale === "en" ? "ar" : "en";

  function handleLanguageChange() {
    router.replace(pathname, {
      locale: nextLocale,
    });
  }

  return (
    <button
      type="button"
      onClick={handleLanguageChange}
      className="rounded-lg border px-4 py-2"
    >
      {locale === "en" ? "العربية" : "English"}
    </button>
  );
}
