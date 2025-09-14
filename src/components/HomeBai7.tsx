import { Link } from "react-router-dom";

export default function HomeBai7() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Trang chủ</h1>
      <p>Chào mừng bạn đến với ứng dụng React!</p>
      <Link to="/aboutBai7">About</Link>
    </div>
  );
}
