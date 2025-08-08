import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const allowedCountries = ["us", "uk", "ind", "fr"];
const allowedLangs = ["en", "fr", "de"];

export async function validateLocaleOrRedirect(params) {
  const { country, lang } = await params;
  const cookieStore = await cookies();

  const cookieCountry = cookieStore.get("country")?.value?.toLowerCase();
  const cookieLang = cookieStore.get("lang")?.value?.toLowerCase();

  const isCountryValid = allowedCountries.includes(country?.toLowerCase());
  const isLangValid = allowedLangs.includes(lang?.toLowerCase());

  if (!isCountryValid || !isLangValid) {
    const finalCountry = isCountryValid ? country.toLowerCase() : (cookieCountry && allowedCountries.includes(cookieCountry) ? cookieCountry : "uk");
    const finalLang = isLangValid ? lang.toLowerCase() : (cookieLang && allowedLangs.includes(cookieLang) ? cookieLang : "en");

    return redirect(`/${finalCountry}/${finalLang}`);
  }
}
