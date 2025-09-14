import React from "react";
import { useParams, Link } from "react-router-dom";

const posts = [
  /* same posts array as in Posts.jsx - you can move this array to a shared file */
  {
    id: 1,
    title: "Bắt đầu với React",
    content:
      "React là thư viện JavaScript phổ biến để xây dựng giao diện người dùng. Với React, bạn có thể tạo các component tái sử dụng, dễ bảo trì và mở rộng. Bài viết này sẽ giúp bạn khởi đầu với React và hiểu cách hoạt động cơ bản của nó. Hãy bắt đầu bằng cách tạo một ứng dụng bằng Create React App hoặc Vite và xem cấu trúc thư mục cơ bản.",
  },
  {
    id: 2,
    title: "Sử dụng TailwindCSS",
    content:
      "TailwindCSS là một framework CSS tiện dụng, tập trung vào utility classes, giúp viết giao diện nhanh hơn. Bạn không còn phải viết CSS dài dòng cho từng component. Bài viết này hướng dẫn cài đặt Tailwind và cách tổ chức class để giữ code gọn.",
  },
  {
    id: 3,
    title: "Giới thiệu về React Router",
    content:
      "React Router là thư viện quản lý routes trong ứng dụng React. Nó cho phép bạn định nghĩa route cha, route con, dynamic params,... giúp xây dựng SPA có điều hướng mượt mà. Bài này sẽ minh họa cách tạo các route và component tương ứng.",
  },
  {
    id: 4,
    title: "Quản lý state với Redux",
    content:
      "Redux là thư viện quản lý state hữu dụng cho các ứng dụng phức tạp. Redux giúp bạn giữ state tập trung, dễ debug và test. Bài viết nói qua các khái niệm như store, reducer, action và cách kết hợp Redux với React.",
  },
  {
    id: 5,
    title: "Hooks trong React",
    content:
      "Hooks là API trong React cho phép bạn dùng state và lifecycle trong function components. useState giúp lưu state cục bộ, useEffect xử lý side-effect. Bài viết này tổng hợp các hook phổ biến và ví dụ thực tế.",
  },
];

export default function PostDetail() {
  const { id } = useParams();
  const postId = id ? parseInt(id, 10) : NaN;
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div>
        <p style={{ color: "#dc2626", fontWeight: 700 }}>
          Bài viết không tồn tại.
        </p>
        <Link to="/blog/posts">⬅ Quay lại danh sách</Link>
      </div>
    );
  }

  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <p>
        Đây là phần mở rộng của nội dung để đảm bảo có 3–4 câu. Bạn có thể thêm
        ví dụ hoặc code snippet thực hành ở đây để minh hoạ rõ hơn.
      </p>
      <Link to="/blog/posts" style={{ color: "#2563eb", fontWeight: 600 }}>
        ⬅ Quay lại danh sách
      </Link>
    </div>
  );
}
