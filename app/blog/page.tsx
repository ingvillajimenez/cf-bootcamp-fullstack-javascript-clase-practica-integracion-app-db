// server component
import { createClient } from "@/lib/supabase/server";
import Post from "./components/Post";

export default async function BlogPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("post")
    .select(
      `
    id,
    title,
    description,
    published_date,
    image,
    category(name),
    author(first_name, last_name)
  `
    )
    .order("id");

  if (error) {
    console.error(error);
    return <div>Error cargando post</div>;
  }

  console.log(data, error);

  return (
    <div>
      {data?.map((post) => (
        <Post key={post.id} {...post} />
      ))}
    </div>
  );
}
