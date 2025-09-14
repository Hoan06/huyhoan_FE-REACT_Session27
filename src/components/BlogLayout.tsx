import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import "../styles/blog.css";

export default function BlogLayout() {
  const loc = useLocation();

  return (
    <div className="blog-app">
      <aside className="blog-sidebar" aria-label="Sidebar">
        <div>
          <div className="blog-logo">
            <div className="icon">MB</div>
            <div>
              <div className="blog-title">My Blog</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                Chia sẻ & Học tập
              </div>
            </div>
          </div>

          <nav className="blog-nav" aria-label="Main menu">
            <Link
              to="/blog/posts"
              className={loc.pathname.startsWith("/blog/posts") ? "active" : ""}
              aria-current={
                loc.pathname.startsWith("/blog/posts") ? "page" : undefined
              }
            >
              Posts
            </Link>
          </nav>
        </div>

        <div className="blog-footer">© 2025 My Blog</div>
      </aside>

      <main className="blog-main">
        <Outlet />
      </main>
    </div>
  );
}
