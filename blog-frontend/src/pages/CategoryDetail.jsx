import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function CategoryDetail() {
  const { id } = useParams();
  const [category, setCategory] = useState(null);

  useEffect(() => {
    fetch(
      `http://localhost:1337/api/categories?filters[documentId][$eq]=${id}&populate=posts`
    )
      .then((res) => res.json())
      .then((json) => setCategory(json.data[0]));
  }, [id]);

  if (!category) return <h1 className="container">Loading...</h1>;

  return (
    <div className="container">
      <h1 className="page-title">{category.Name}</h1>

      <h2 className="page-title" style={{ fontSize: "1.6rem" }}>
        Posts in {category.Name}
      </h2>

      <div className="post-list">
        {category.posts?.map((post) => (
          <div key={post.id} className="post-card">
            <h2>{post.Title}</h2>
            <Link to={`/post/${post.documentId}`} className="read-btn">
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
