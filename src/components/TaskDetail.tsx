import { Link, useNavigate, useParams } from "react-router-dom";
import { tasks, type IDataTask } from "./TaskList";

export default function TaskDetail() {
  const { id } = useParams();
  const taskId = id ? parseInt(id) : NaN;
  const navigate = useNavigate();

  const task: IDataTask | undefined = tasks.find((t) => t.id === taskId);

  const handleClick = () => {
    navigate("/taskList");
  };
  if (!task) {
    return (
      <div>
        <h3>Công việc không tồn tại</h3>
        <Link to="/taskList">⬅ Quay lại danh sách</Link>
      </div>
    );
  }

  return (
    <div className="info">
      <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>{task.title}</h2>
      <p style={{ marginBottom: "10px" }}>{task.description}</p>
      <button
        style={{
          padding: "12px",
          backgroundColor: "#2b7fff",
          color: "white",
          borderRadius: "8px",
          border: "none",
        }}
        onClick={handleClick}
      >
        Quay lại
      </button>
    </div>
  );
}
