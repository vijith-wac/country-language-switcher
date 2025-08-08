import { validateLocaleOrRedirect } from "@/utils/localeUtils";

export default async function AboutPage({ params }) {
   await validateLocaleOrRedirect(params);
  return (
    <section>
      <h1>About Us</h1>
      <p>Country: </p>
    </section>
  );
}
