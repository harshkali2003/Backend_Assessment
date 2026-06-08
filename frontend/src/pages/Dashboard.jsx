import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await api.get(
        "/task/api/v1/tasks"
      );

      setTasks(response.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();

    try {
      await api.post(
        "/task/api/v1/tasks",
        {
          title,
          description,
        }
      );

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (err) {
      alert(
        err?.response?.data?.message ||
          "Failed to create task"
      );
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(
        `/task/api/v1/tasks/${id}`
      );

      fetchTasks();
    } catch (err) {
      alert(
        err?.response?.data?.message ||
          "Failed to delete task"
      );
    }
  };

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const updateTask = async () => {
    try {
      await api.patch(
        `/task/api/v1/tasks/${editingId}`,
        {
          title: editTitle,
          description: editDescription,
        }
      );

      setEditingId(null);
      fetchTasks();
    } catch (err) {
      alert(
        err?.response?.data?.message ||
          "Failed to update task"
      );
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div>
          <h2>Task Manager</h2>
          <p>{user?.name}</p>
        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </nav>

      <div className="create-task">
        <h3>Create Task</h3>

        <form onSubmit={createTask}>
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            required
          />

          <textarea
            placeholder="Task description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            required
          />

          <button type="submit">
            Create Task
          </button>
        </form>
      </div>

      <div className="tasks-grid">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="task-card"
          >
            {editingId === task._id ? (
              <>
                <input
                  value={editTitle}
                  onChange={(e) =>
                    setEditTitle(
                      e.target.value
                    )
                  }
                />

                <textarea
                  value={editDescription}
                  onChange={(e) =>
                    setEditDescription(
                      e.target.value
                    )
                  }
                />

                <div className="task-actions">
                  <button
                    onClick={updateTask}
                  >
                    Save
                  </button>

                  <button
                    onClick={() =>
                      setEditingId(null)
                    }
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3>{task.title}</h3>

                <p>
                  {task.description}
                </p>

                <div className="task-actions">
                  <button
                    onClick={() =>
                      startEdit(task)
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteTask(task._id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;