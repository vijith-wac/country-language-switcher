import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const allowedCountries = ["us", "uk", "ind", "fr"];
const allowedLangs = ["en", "de", "fr"];

export default async function RootPage() {
  const cookieStore = await cookies();

  const cookieCountry = cookieStore.get("country")?.value?.toLowerCase();
  const cookieLang = cookieStore.get("lang")?.value?.toLowerCase();

  // Validate cookie values, fallback to default
  const country = allowedCountries.includes(cookieCountry) ? cookieCountry : "uk";
  const lang = allowedLangs.includes(cookieLang) ? cookieLang : "en";

  // Redirect to /country/lang
  return redirect(`/${country}/${lang}`);
}
