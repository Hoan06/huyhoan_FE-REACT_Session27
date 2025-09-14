import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div>
      <div className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="text-helo">
        <h3>Thông tin liên hệ</h3>
        <p>Email : vana@gmail.com</p>
        <p>Số điện thoại : 0123456789</p>
        <p>Linkedln : linkedln.com/in/nguyenvana</p>
      </div>
    </div>
  );
}
