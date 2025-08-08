'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Cookies from "js-cookie";
import CustomLink from '@/component/CustomLink/CustomLink';
export default function Header({ country, lang }) {
  const router = useRouter();
  const pathname = usePathname();


 const getRestOfPath = () => {
    const parts = pathname.split("/").slice(3);
    return parts.join("/");
  };

  const handleCountryChange = (e) => {
    const newCountry = e.target.value;
    Cookies.set("country", newCountry, { expires: 365 });
    router.push(`/${newCountry}/${lang}/${getRestOfPath()}`);
  };
  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    Cookies.set("lang", newLang, { expires: 365 });
    router.push(`/${country}/${newLang}/${getRestOfPath()}`);
  };

  return (
    <header style={{ background: '#222', padding: '1rem' }}>
      <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <CustomLink href={`/`} style={{ color: '#fff' }}>
          Home
        </CustomLink>
        <CustomLink href={`/about`} style={{ color: '#fff' }}>
          About
        </CustomLink>
        <CustomLink href={`/contact`} style={{ color: '#fff' }}>
          Contact
        </CustomLink>
        <CustomLink href={`/blog`} style={{ color: '#fff' }}>
          Blog
        </CustomLink>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
          <select value={country} onChange={handleCountryChange}>
            {['uk', 'us', 'fr'].map((c) => (
              <option key={c} value={c}>
                {c.toUpperCase()}
              </option>
            ))}
          </select>

          <select value={lang} onChange={handleLanguageChange}>
            {['en', 'fr', 'de'].map((l) => (
              <option key={l} value={l}>
                {l.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </nav>
    </header>
  );
}
