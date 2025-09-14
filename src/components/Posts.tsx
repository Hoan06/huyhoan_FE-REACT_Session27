import React from "react";
import { Link } from "react-router-dom";

const posts = [
  {
    id: 1,
    title: "Bắt đầu với React",
    excerpt:
      "Giới thiệu về React và cách khởi tạo dự án. Thích hợp cho người mới bắt đầu...",
    content:
      "React là thư viện JavaScript phổ biến để xây dựng giao diện người dùng. Với React, bạn có thể tạo các component tái sử dụng, dễ bảo trì và mở rộng. Bài viết này sẽ giúp bạn khởi đầu với React và hiểu cách hoạt động cơ bản của nó. Hãy bắt đầu bằng cách tạo một ứng dụng bằng Create React App hoặc Vite và xem cấu trúc thư mục cơ bản.",
  },
  {
    id: 2,
    title: "Sử dụng TailwindCSS",
    excerpt:
      "Tailwind giúp bạn xây dựng giao diện nhanh bằng utility classes...",
    content:
      "TailwindCSS là một framework CSS tiện dụng, tập trung vào utility classes, giúp viết giao diện nhanh hơn. Bạn không còn phải viết CSS dài dòng cho từng component. Bài viết này hướng dẫn cài đặt Tailwind và cách tổ chức class để giữ code gọn.",
  },
  {
    id: 3,
    title: "Giới thiệu về React Router",
    excerpt: "Sử dụng React Router để điều hướng trong SPA...",
    content:
      "React Router là thư viện quản lý routes trong ứng dụng React. Nó cho phép bạn định nghĩa route cha, route con, dynamic params,... giúp xây dựng SPA có điều hướng mượt mà. Bài này sẽ minh họa cách tạo các route và component tương ứng.",
  },
  {
    id: 4,
    title: "Quản lý state với Redux",
    excerpt: "Khi ứng dụng lớn, Redux giúp centralize state...",
    content:
      "Redux là thư viện quản lý state hữu dụng cho các ứng dụng phức tạp. Redux giúp bạn giữ state tập trung, dễ debug và test. Bài viết nói qua các khái niệm như store, reducer, action và cách kết hợp Redux với React.",
  },
  {
    id: 5,
    title: "Hooks trong React",
    excerpt: "useState, useEffect và các hook phổ biến giúp code sạch hơn...",
    content:
      "Hooks là API trong React cho phép bạn dùng state và lifecycle trong function components. useState giúp lưu state cục bộ, useEffect xử lý side-effect. Bài viết này tổng hợp các hook phổ biến và ví dụ thực tế.",
  },
];

export default function Posts() {
  return (
    <div>
      <div className="page-heading">
        <h2>Danh sách bài viết</h2>
      </div>

      <div className="post-list">
        {posts.map((p) => (
          <article key={p.id} className="post-card">
            <h3 className="post-title">
              <Link to={`/blog/posts/${p.id}`}>{p.title}</Link>
            </h3>
            <p className="excerpt">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
