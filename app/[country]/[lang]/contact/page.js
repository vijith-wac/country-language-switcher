import { validateLocaleOrRedirect } from "@/utils/localeUtils";

export default async function ContactPage({ params }) {
  await validateLocaleOrRedirect(params);
  return (
    <section>
      <h1>Contact Us</h1>
      <p>Country:Language</p>
    </section>
  );
}
