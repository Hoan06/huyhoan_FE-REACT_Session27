import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import About from "../components/About";
import Contact from "../components/Contact";
import ProductList from "../components/ProductList";
import ProductDetail from "../components/ProductDetail";
import TaskList from "../components/TaskList";
import TaskDetail from "../components/TaskDetail";
import ProductSearch from "../components/ProductSearch";
import BlogLayout from "../components/BlogLayout";
import Posts from "../components/Posts";
import PostDetail from "../components/PostDetail";
import HomeBai7 from "../components/HomeBai7";
import AboutBai7 from "../components/AboutBai7";
import NotFound from "../components/NotFound";
import Login from "../components/Login";
import Register from "../components/Register";

export const routers = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/contact", element: <Contact /> },
  { path: "/productList", element: <ProductList /> },
  { path: "/productDetail/:id", element: <ProductDetail /> },
  { path: "/taskList", element: <TaskList /> },
  { path: "/taskDetail/:id", element: <TaskDetail /> },
  { path: "/productSearch", element: <ProductSearch /> },
  { path: "/homeBai7", element: <HomeBai7 /> },
  { path: "/aboutBai7", element: <AboutBai7 /> },
  { path: "*", element: <NotFound /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  {
    path: "/blog",
    element: <BlogLayout />,
    children: [
      { index: true, element: <Posts /> },
      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <PostDetail /> },
    ],
  },
]);
