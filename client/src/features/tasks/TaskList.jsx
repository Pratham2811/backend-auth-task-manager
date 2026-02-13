import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, deleteTask } from "./taskSlice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function TaskList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { list, loading } = useSelector((state) => state.tasks);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const loadTasks = async () => {
    try {
      await dispatch(fetchTasks()).unwrap();
    } catch (error) {
      if (error?.statusCode === 401) {
        toast.error("User not logged in. Please login.");
        navigate("/login");
      } else {
        toast.error("Failed to load tasks");
      }
    }
  };

  useEffect(() => {
    loadTasks();
  }, [dispatch]);

  const handleEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
  };

  const handleSave = async (id) => {
    if (!editTitle.trim()) {
      toast.error("Task title cannot be empty");
      return;
    }

    try {
      await dispatch(updateTask({ id, title: editTitle })).unwrap();

      setEditingId(null);
      toast.success("Task updated");
    } catch (err) {
      toast.error("Failed to update task");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditTitle("");
  };

  if (loading.fetch) {
    return (
      <div className="bg-white rounded-xl p-6">
        <p className="text-gray-500">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Tasks</h2>

      {list.length === 0 ? (
        <p className="text-gray-500 text-sm">No tasks yet. Add one above.</p>
      ) : (
        <div className="space-y-3">
          {list.map((task) => (
            <div
              key={task._id}
              className="flex items-center justify-between border rounded-lg px-4 py-3"
            >
              {/* LEFT SIDE */}
              {editingId === task._id ? (
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="flex-1 mr-3 px-2 py-1 border rounded-md focus:outline-none focus:ring-1 focus:ring-black"
                />
              ) : (
                <span className="text-gray-700">{task.title}</span>
              )}

              {/* ACTIONS */}
              <div className="flex gap-2">
                {editingId === task._id ? (
                  <>
                    <button
                      onClick={() => handleSave(task._id)}
                      className="px-3 py-1 text-sm rounded-md bg-black text-white hover:bg-gray-900"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-3 py-1 text-sm rounded-md border"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(task)}
                      className="px-3 py-1 text-sm rounded-md border hover:bg-gray-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => dispatch(deleteTask(task._id))}
                      className="px-3 py-1 text-sm rounded-md bg-red-500 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
