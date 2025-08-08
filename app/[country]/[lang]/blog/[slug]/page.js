import { validateLocaleOrRedirect } from "@/utils/localeUtils";

export default async function BlogDetailPage({ params }) {
  const {slug} = await params
  await validateLocaleOrRedirect(params);

  // For demo: match slug to a post
  const blogPosts = {
    "first-post": {
      title: "First Blog Post",
      content: "This is the full content of the first post."
    },
    "second-post": {
      title: "Second Blog Post",
      content: "This is the full content of the second post."
    },
    "nextjs-tips": {
      title: "Next.js Tips",
      content: "Here are some awesome tips for Next.js developers."
    }
  };

  const post = blogPosts[slug];

  if (!post) {
    return <p>Post not found.</p>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p><em>Country:</em></p>
      <p>{post.content}</p>
    </div>
  );
}
