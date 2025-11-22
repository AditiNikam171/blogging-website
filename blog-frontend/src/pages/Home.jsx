import { useEffect, useState } from "react";
import { Link } from "react-router-dom";



export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:1337/api/posts?populate=*")
      .then((res) => res.json())
      .then((json) => setPosts(json.data));
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.Title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="page-title">Latest Posts</h1>

      {/* 🔍 SEARCH INPUT */}
      <input
        type="text"
        placeholder="Search posts..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="post-list">
        {filteredPosts.length === 0 ? (
          <p>No posts found.</p>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="post-card">
              <h2>{post.Title}</h2>
              <Link to={`/post/${post.documentId}`} className="read-btn">
                Read More →
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
