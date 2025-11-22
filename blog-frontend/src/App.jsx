import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Post from "./pages/Post";
import Categories from "./pages/Categories";
import CategoryDetail from "./pages/CategoryDetail";
import Authors from "./pages/Authors";
import AuthorDetail from "./pages/AuthorDetail";
import Navbar from "./components/Navbar";
import "./App.css";



function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:slug" element={<Post />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:id" element={<CategoryDetail />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/:id" element={<AuthorDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
