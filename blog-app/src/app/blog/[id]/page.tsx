"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BlogPost, getPostById } from "@/lib/blog-store";

function estimateReadTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="mt-8 mb-4 text-xl font-semibold">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="mt-10 mb-5 text-2xl font-bold lg:text-3xl">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("# ")) {
      elements.push(
        <h1 key={i} className="mt-10 mb-5 text-3xl font-bold lg:text-4xl">
          {line.slice(2)}
        </h1>
      );
    } else if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre
          key={i}
          className="my-6 overflow-x-auto rounded-xl bg-muted p-5 text-sm leading-relaxed"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
    } else if (line.startsWith("- **")) {
      const match = line.match(/^- \*\*(.+?)\*\*(.*)$/);
      if (match) {
        elements.push(
          <li key={i} className="ml-6 list-disc leading-8">
            <strong>{match[1]}</strong>
            {match[2]}
          </li>
        );
      }
    } else if (line.startsWith("- ")) {
      elements.push(
        <li key={i} className="ml-6 list-disc leading-8">
          {line.slice(2)}
        </li>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={i} className="h-3" />);
    } else {
      const formatted = line
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(
          /`(.+?)`/g,
          '<code class="rounded-md bg-muted px-2 py-1 text-sm font-mono">$1</code>'
        );
      elements.push(
        <p
          key={i}
          className="text-base leading-8 lg:text-lg lg:leading-9"
          dangerouslySetInnerHTML={{ __html: formatted }}
        />
      );
    }
  }

  return elements;
}

export default function BlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = getPostById(params.id as string);
    if (!found || !found.published) {
      router.push("/");
      return;
    }
    setPost(found);
    setLoading(false);
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!post) return null;

  const readTime = estimateReadTime(post.content);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <Link href="/">
        <Button variant="ghost" className="mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blogs
        </Button>
      </Link>

      {/* Full-width cover image */}
      {post.coverImage && (
        <div className="mb-10 overflow-hidden rounded-2xl">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-72 w-full object-cover sm:h-96 lg:h-[28rem]"
          />
        </div>
      )}

      {/* Article content - wider max-width */}
      <article className="mx-auto max-w-4xl">
        <div className="mb-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-sm">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl lg:leading-tight">
          {post.title}
        </h1>

        <div className="mb-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {readTime} min read
          </span>
        </div>

        <p className="mb-8 text-lg text-muted-foreground lg:text-xl lg:leading-relaxed">
          {post.excerpt}
        </p>

        <Separator className="mb-10" />

        <div className="prose dark:prose-invert max-w-none">
          {renderMarkdown(post.content)}
        </div>
      </article>
    </div>
  );
}
