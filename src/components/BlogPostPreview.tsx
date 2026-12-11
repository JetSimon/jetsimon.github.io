import BlogPost from "../data_types/BlogPost";
import Box from "./Box";
import { Link } from "react-router-dom";
interface BlogPostPreviewProps {
  postId: string;
  post: BlogPost;
}

function BlogPostPreview(props: BlogPostPreviewProps) {
  return (
    <div
      style={{
        textAlign: "center",
        display: "inline-block",
        userSelect: "none",
      }}
    >
      <Link to={"../blog/" + props.postId}>
        <Box>
          <div className="BigHover">{props.post.title}</div>
        </Box>
      </Link>
    </div>
  );
}

export default BlogPostPreview;
