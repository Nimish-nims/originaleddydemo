"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BlogPost, getPublishedPosts } from "@/lib/blog-store";

export default function HomePage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    setPosts(getPublishedPosts());
  }, []);

  const [featured, ...rest] = posts;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Our Blog
        </h1>
        <p className="mt-4 text-lg text-muted-foreground lg:text-xl">
          Insights, tutorials, and updates from our team
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center">
          <p className="text-lg text-muted-foreground">
            No posts published yet. Check back soon!
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Featured Post - Full Width Hero */}
          {featured && (
            <Link href={`/blog/${featured.id}`} className="block">
              <Card className="group overflow-hidden transition-shadow hover:shadow-xl">
                <div className="grid lg:grid-cols-2">
                  {featured.coverImage && (
                    <div className="overflow-hidden">
                      <img
                        src={featured.coverImage}
                        alt={featured.title}
                        className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105 lg:h-full"
                      />
                    </div>
                  )}
                  <div className="flex flex-col justify-center p-8 lg:p-12">
                    <div className="mb-3 flex flex-wrap gap-2">
                      {featured.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h2 className="mb-3 text-2xl font-bold tracking-tight lg:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mb-6 text-muted-foreground lg:text-lg">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <User className="h-4 w-4" />
                        {featured.author}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" />
                        {new Date(featured.createdAt).toLocaleDateString(
                          "en-US",
                          { year: "numeric", month: "long", day: "numeric" }
                        )}
                      </span>
                    </div>
                    <Button variant="ghost" className="mt-6 w-fit gap-2">
                      Read more <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          )}

          {/* Remaining Posts - Grid */}
          {rest.length > 0 && (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`} className="block">
                  <Card className="group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
                    {post.coverImage && (
                      <div className="overflow-hidden">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <CardHeader className="flex-1">
                      <div className="mb-2 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <CardTitle className="line-clamp-2 text-xl">
                        {post.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3 text-sm">
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="mt-auto pb-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User className="h-3.5 w-3.5" />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(post.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <span className="flex items-center gap-1 text-sm font-medium">
                          Read more <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
