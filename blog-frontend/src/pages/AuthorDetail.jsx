import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function AuthorDetail() {
  const { id } = useParams();
  const [posts, setPosts] = useState([]);
  const [authorName, setAuthorName] = useState("");

  useEffect(() => {
    if (!id) return;

    // Fetch posts by author
    fetch(
      `http://localhost:1337/api/posts?filters[author][documentId][$eq]=${id}&populate=*`
    )
      .then((r) => r.json())
      .then((j) => setPosts(j.data || []))
      .catch(() => setPosts([]));

    // Fetch author name
    fetch(
      `http://localhost:1337/api/authors?filters[documentId][$eq]=${id}`
    )
      .then((r) => r.json())
      .then((j) => {
        const a = j.data?.[0];
        const name = a?.Name ?? a?.attributes?.Name;
        if (name) setAuthorName(name);
      })
      .catch(() => {});
  }, [id]);

  return (
    <div className="container">
      {/* 🔥 Gradient Heading */}
      <h1 className="page-title">Author: {authorName || id}</h1>

      {/* Post List */}
      <div className="post-list">
        {posts.length === 0 && <p>No posts by this author yet.</p>}

        {posts.map((p) => {
          const post = p;
          const title =
            post.Title ?? post.attributes?.Title ?? post.title;
          const slug =
            post.documentId ??
            post.attributes?.documentId ??
            post.slug;

          return (
            <div key={post.id} className="post-card">
              <h2>{title}</h2>

              <Link to={`/post/${slug}`} className="read-btn">
                Read More →
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
