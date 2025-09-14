import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 1500,
    description: "Laptop mạnh mẽ cho công việc và học tập.",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 800,
    description: "Điện thoại thông minh với camera chất lượng cao.",
  },
  {
    id: 3,
    name: "Tai nghe",
    price: 100,
    description: "Tai nghe không dây, pin lâu, âm thanh rõ nét.",
  },
  {
    id: 4,
    name: "Chuột gaming",
    price: 50,
    description: "Chuột chơi game DPI cao, đèn RGB đẹp mắt.",
  },
  {
    id: 5,
    name: "Bàn phím cơ",
    price: 120,
    description: "Bàn phím cơ với switch bền và phản hồi nhanh.",
  },
];

export default function ProductList() {
  return (
    <div>
      <div className="header">
        <h2>Trang chi tiết sản phẩm</h2>
      </div>
      <div className="content-main">
        <div className="listNameHead">Danh sách sản phẩm</div>
        <div className="cart-main">
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                width: "200px",
                borderRadius: "8px",
              }}
            >
              <h3>{p.name}</h3>
              <p>Giá: ${p.price}</p>
              <p>{p.description}</p>
              <Link to={`/productDetail/${p.id}`}>Xem chi tiết</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
