import { validateLocaleOrRedirect } from "@/utils/localeUtils";
import { redirect } from "next/navigation";


export default async function CountryPage({ params }) {
   await validateLocaleOrRedirect(params);

  // Redirect to valid country with default lang 'en'
  return redirect(`/en`);
}
