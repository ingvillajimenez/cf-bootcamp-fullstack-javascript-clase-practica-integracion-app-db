import { createClient } from "@/lib/supabase/server";
import Markdown from "react-markdown";

import "./page.css";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("post")
    .select(
      `
    title,
    content,
    published_date,
    image,
    category(name),
    author(first_name, last_name)
  `
    )
    .eq("id", id)
    .single();
  console.log(data, error);

  return (
    <div className="container">
      <Markdown>{data?.content}</Markdown>
    </div>
  );
}
