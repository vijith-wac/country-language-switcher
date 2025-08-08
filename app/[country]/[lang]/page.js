import { validateLocaleOrRedirect } from "@/utils/localeUtils";

export default async function HomePage({ params }) {
  await validateLocaleOrRedirect(params);
  return (
    <section>
      <h1>Welcome lang</h1>
      <p>This is the localized home page.</p>
    </section>
  );
}
