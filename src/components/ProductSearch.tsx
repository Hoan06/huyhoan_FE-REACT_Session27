import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

interface IProducts {
  id: number;
  name: string;
  price: number;
  description: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export const products: IProducts[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 25990000,
    description: "Điện thoại cao cấp với chip A17 Pro và camera tiên tiến.",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    price: 26990000,
    description: "Smartphone flagship của Samsung với camera 200MP.",
  },
  {
    id: 3,
    name: "MacBook Air M2",
    price: 28990000,
    description: "Laptop mỏng nhẹ với chip Apple M2 hiệu năng mạnh mẽ.",
  },
  {
    id: 4,
    name: "Dell XPS 13",
    price: 31990000,
    description: "Laptop siêu mỏng với màn hình InfinityEdge sắc nét.",
  },
  {
    id: 5,
    name: 'iPad Pro 12.9"',
    price: 31990000,
    description: "Máy tính bảng cao cấp với màn hình Liquid Retina XDR.",
  },
];

export default function ProductSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const [keyword, setKeyword] = useState(searchQuery);

  useEffect(() => {
    setKeyword(searchQuery);
  }, [searchQuery]);

  const handleSearch = () => {
    if (keyword.trim()) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="product-list">
      <h2>Danh sách sản phẩm</h2>

      <div style={{ marginBottom: "16px" }}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Nhập từ khóa..."
          style={{ padding: "6px", marginRight: "8px" }}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <h3>{p.name}</h3>
            <p>Giá: {p.price.toLocaleString()}đ</p>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
