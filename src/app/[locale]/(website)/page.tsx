import { getTranslations } from "next-intl/server";
import LanguageSwitcher from "@/components/shared/LanguageSwitcher";

export default async function Home() {
  const t = await getTranslations('HomePage')
  return <>
    <main>
      <LanguageSwitcher/>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
    </main>
  </>
}
