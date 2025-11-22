import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(
      `http://localhost:1337/api/posts?filters[documentId][$eq]=${slug}&populate=*`
    )
      .then((res) => res.json())
      .then((json) => setPost(json.data[0]));
  }, [slug]);

  if (!post) return <h1 className="container">Loading...</h1>;

  // Get image URL
  const imageUrl =
    post.CoverImage && post.CoverImage.length > 0
      ? `http://localhost:1337${post.CoverImage[0].url}`
      : null;

  return (
    <div className="container">
      {/* ✅ SHOW COVER IMAGE */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={post.CoverImage[0].alternativeText || "Cover Image"}
          className="post-cover"
        />
      )}

      <h1 className="post-title">{post.Title}</h1>

      <div className="post-content">
        {post.Content?.map((block, index) => (
          <p key={index}>{block.children?.[0]?.text}</p>
        ))}
      </div>

      <div className="meta">
        <p>
          <strong>Category:</strong> {post.category?.Name}
        </p>
        <p>
          <strong>Author:</strong> {post.author?.Name}
        </p>
        <p>
          <strong>Published:</strong>{" "}
          {new Date(post.PublishedOn).toDateString()}
        </p>
      </div>
    </div>
  );
}
