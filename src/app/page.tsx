import Experience from "@/components/Experience";
import { getPosts } from "@/lib/posts";

export default function Page() {
  return <Experience posts={getPosts().slice(0, 3)} />;
}
