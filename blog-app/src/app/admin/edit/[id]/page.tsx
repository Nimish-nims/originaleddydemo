"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { BlogEditor } from "@/components/blog-editor";
import { BlogPost, getPostById } from "@/lib/blog-store";

export default function EditPostPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = getPostById(params.id as string);
    if (!found) {
      router.push("/admin");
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

  return <BlogEditor post={post} />;
}
