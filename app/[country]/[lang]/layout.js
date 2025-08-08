// app/[country]/[lang]/layout.js
import Header from './Header';

export default async function LocaleLayout({ children, params }) {
  const { country, lang } = await params;

  return (
    <html lang={lang}>
      <body>
        {/* Pass params to client Header */}
        <Header country={country} lang={lang} />
        <main>{children}</main>
      </body>
    </html>
  );
}
