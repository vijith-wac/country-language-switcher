import CustomLink from "@/component/CustomLink/CustomLink";
import { validateLocaleOrRedirect } from "@/utils/localeUtils";
import Link from "next/link";

export default async function BlogListPage({ params, ...context }) {
   const currentPathname = context?.pathname || "/"; 
   await validateLocaleOrRedirect(params,currentPathname);

  const blogs = [
    { slug: "first-post", title: "First Blog Post", excerpt: "This is the first post." },
    { slug: "second-post", title: "Second Blog Post", excerpt: "This is the second post." },
    { slug: "nextjs-tips", title: "Next.js Tips", excerpt: "Learn some cool Next.js tricks." },
  ];

  return (
    <div>
      <h1>Blog</h1>
      <ul>
        {blogs.map((post) => (
          <li key={post.slug} style={{ marginBottom: "1rem" }}>
            <CustomLink 
              href={`/blog/${post.slug}`} 
              style={{ color: "blue", textDecoration: "none", fontWeight: 500 }}
            >
              <strong>{post.title}</strong>
            </CustomLink>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
