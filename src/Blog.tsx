import "./App.css";
import "./Blog.css";
import ThreeText from "./components/ThreeText";
import { redirect, useParams } from "react-router-dom";
import BlogPost from "./data_types/BlogPost";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

const postMarkdowns = import.meta.glob("./assets/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const postDatas = import.meta.glob("./assets/posts/*.json", { eager: true });

function Blog() {
  const { postId } = useParams();
  const postData = postDatas[`./assets/posts/${postId}.json`] as BlogPost;
  const postMarkdown = postMarkdowns[`./assets/posts/${postId}.md`];

  if (!postData || !postMarkdown) {
    redirect("/error-post-not-found");
  }

  return (
    <div className="BlogArea">
      <div className="BlogTitleArea">
        <ThreeText>{postData.title}</ThreeText>
      </div>
      <Markdown rehypePlugins={[remarkGfm, rehypeRaw]}>{postMarkdown}</Markdown>
    </div>
  );
}

export default Blog;
