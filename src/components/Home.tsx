import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <div className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="text-helo">
        <h3>Chào mừng đến với ứng dụng giới thiệu bản thân</h3>
        <p>
          Đây là ứng dụng đơn giản bạn tìm hiểu về tôi.Hãy khám phá các trang
          khác để biết thêm chi tiết!
        </p>
      </div>
    </div>
  );
}
