import { Link } from "react-router-dom";

export interface IDataTask {
  id: number;
  title: string;
  description: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export const tasks: IDataTask[] = [
  {
    id: 1,
    title: "Học React Router",
    description: "Làm quen với Dynamic Routers và usaNavigate",
  },
  {
    id: 2,
    title: "Ôn lại Tailwind",
    description: "Thực hành tạo UI cơ bản bằng Tailwind CSS",
  },
  {
    id: 3,
    title: "Hoàn thành BTVN",
    description: "Đẩy code lên Github và nộp link",
  },
];

export default function TaskList() {
  return (
    <div className="main-todoList">
      <div className="title">
        <h3>Danh sách công việc</h3>
      </div>
      <div className="mainContentList">
        {tasks.map((p) => (
          <div className="cartSon">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <Link to={`/TaskDetail/ ${p.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
