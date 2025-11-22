import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:1337/api/categories?populate=*")
      .then((res) => res.json())
      .then((json) => setCategories(json.data));
  }, []);

  return (
    <div className="container">
      <h1 className="page-title">Categories</h1>

      <div className="item-list">
        {categories.map((cat) => (
          <div key={cat.id} className="item-card">
            <Link
              to={`/categories/${cat.documentId}`}
              className="item-link"
            >
              {cat.Name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
