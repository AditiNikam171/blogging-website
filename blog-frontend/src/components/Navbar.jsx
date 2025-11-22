import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo"><Link to="/" style={{color:"inherit", textDecoration:"none"}}>My Blog</Link></h2>
      <div>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/categories" className="nav-link">Categories</Link>
        <Link to="/authors" className="nav-link">Authors</Link>
      </div>
    </nav>
  );
}
