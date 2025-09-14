import { Link, useParams } from "react-router-dom";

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

export default function ProductDetail() {
  const { id } = useParams();
  const idProduct = id ? parseInt(id, 10) : NaN;
  const product = products.find((item) => item.id === idProduct);

  return (
    <div>
      <div className="header">
        <h2>Trang chi tiết sản phẩm</h2>
      </div>
      <div className="content-main">
        <div className="listNameHead">Chi tiết sản phẩm</div>
        <div className="detail-product">
          {product ? (
            <>
              <h3>{product.name}</h3>
              <p>Giá : ${product.price}</p>
              <p>Mô tả : {product.description}</p>
              <Link to="/productList">Quay lại danh sách sản phẩm</Link>
            </>
          ) : (
            <p>Sản phẩm không tồn tại.</p>
          )}
        </div>
      </div>
    </div>
  );
}
