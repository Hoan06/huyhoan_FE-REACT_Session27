import { Link } from "react-router-dom";

export default function About() {
  return (
    <div>
      <div className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="text-helo">
        <h3>Giới thiệu bản thân</h3>
        <p>
          Xin chào!Tôi là Nguyễn Văn A, một lập trình viên Frontend đầy đam mê .
          Tôi yêu thích việc xây dựng các ứng dụng web hiện đại và tối ưu trải
          nghiệm người dùng.
        </p>
        <p>Sở thích : Đọc sách, viết code và đi du lịch</p>
        <p>
          Mục tiêu : Trở thành một lập trình viên xuất sắc và tạo ra những sản
          phẩm công nghệ có giá trị!
        </p>
      </div>
    </div>
  );
}
