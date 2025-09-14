import { Link } from "react-router-dom";

export default function About() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>About</h1>
      <p>Đây là trang giới thiệu.</p>
      <Link to="/homeBai7">Quay về trang chủ</Link>
    </div>
  );
}
