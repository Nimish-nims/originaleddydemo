export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  coverImage: string;
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = "blog-posts";

const defaultPosts: BlogPost[] = [
  {
    id: "1",
    title: "Getting Started with Next.js 15",
    excerpt:
      "Learn how to build modern web applications with Next.js 15 and the App Router.",
    content: `## Introduction

Next.js 15 brings exciting new features that make building web applications easier than ever. In this post, we'll explore the key features and how to get started.

## The App Router

The App Router is the recommended way to build new Next.js applications. It provides:

- **Server Components** by default for better performance
- **Nested Layouts** for shared UI across routes
- **Streaming** for progressive rendering
- **Built-in SEO** support with the Metadata API

## Getting Started

To create a new Next.js project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This sets up everything you need including TypeScript, Tailwind CSS, and ESLint.

## Conclusion

Next.js 15 is a powerful framework that makes building modern web applications a breeze. Stay tuned for more tutorials!`,
    author: "Admin",
    coverImage: "https://picsum.photos/seed/nextjs/800/400",
    tags: ["Next.js", "React", "Web Development"],
    published: true,
    createdAt: "2026-03-15T10:00:00Z",
    updatedAt: "2026-03-15T10:00:00Z",
  },
  {
    id: "2",
    title: "Mastering Tailwind CSS",
    excerpt:
      "A comprehensive guide to building beautiful UIs with Tailwind CSS utility classes.",
    content: `## Why Tailwind CSS?

Tailwind CSS is a utility-first CSS framework that lets you build custom designs without leaving your HTML. Here's why developers love it.

## Utility-First Approach

Instead of writing custom CSS, you compose designs using pre-built utility classes:

- **Spacing**: \`p-4\`, \`m-2\`, \`gap-6\`
- **Colors**: \`bg-blue-500\`, \`text-white\`
- **Typography**: \`text-lg\`, \`font-bold\`
- **Layout**: \`flex\`, \`grid\`, \`items-center\`

## Dark Mode

Tailwind makes dark mode simple with the \`dark:\` variant:

\`\`\`html
<div class="bg-white dark:bg-gray-900">
  <p class="text-black dark:text-white">Hello!</p>
</div>
\`\`\`

## Responsive Design

Use breakpoint prefixes for responsive layouts:

- \`sm:\` - 640px and up
- \`md:\` - 768px and up
- \`lg:\` - 1024px and up

## Conclusion

Tailwind CSS speeds up development while giving you full design control. Give it a try!`,
    author: "Admin",
    coverImage: "https://picsum.photos/seed/tailwind/800/400",
    tags: ["CSS", "Tailwind", "Design"],
    published: true,
    createdAt: "2026-03-14T08:00:00Z",
    updatedAt: "2026-03-14T08:00:00Z",
  },
  {
    id: "3",
    title: "TypeScript Best Practices in 2026",
    excerpt:
      "Essential TypeScript patterns and practices every developer should know.",
    content: `## Why TypeScript?

TypeScript adds static typing to JavaScript, catching errors before they reach production. Let's explore some best practices.

## Use Strict Mode

Always enable strict mode in your \`tsconfig.json\`:

\`\`\`json
{
  "compilerOptions": {
    "strict": true
  }
}
\`\`\`

## Prefer Interfaces for Objects

Use interfaces for object shapes and types for unions:

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
}

type Status = "active" | "inactive" | "pending";
\`\`\`

## Use Generics

Generics make your code reusable and type-safe:

\`\`\`typescript
function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}
\`\`\`

## Conclusion

Following these TypeScript best practices will make your code more robust and maintainable.`,
    author: "Admin",
    coverImage: "https://picsum.photos/seed/typescript/800/400",
    tags: ["TypeScript", "JavaScript", "Best Practices"],
    published: true,
    createdAt: "2026-03-13T12:00:00Z",
    updatedAt: "2026-03-13T12:00:00Z",
  },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getAllPosts(): BlogPost[] {
  if (!isBrowser()) return defaultPosts;

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts));
    return defaultPosts;
  }
  return JSON.parse(stored);
}

export function getPublishedPosts(): BlogPost[] {
  return getAllPosts().filter((post) => post.published);
}

export function getPostById(id: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.id === id);
}

export function savePost(post: BlogPost): void {
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.id === post.id);
  if (index >= 0) {
    posts[index] = post;
  } else {
    posts.unshift(post);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function deletePost(id: string): void {
  const posts = getAllPosts().filter((post) => post.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
