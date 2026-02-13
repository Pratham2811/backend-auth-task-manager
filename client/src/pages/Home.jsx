import { useDispatch, useSelector } from "react-redux";

import TaskForm from "../features/tasks/TaskForm";
import TaskList from "../features/tasks/TaskList";
import { toast } from "sonner";
import { logout } from "../features/auth/authSlice.js";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      toast.success("user logged out");
      navigate("/login");
    } catch (error) {
      toast.error("Error while loggin out");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">
            Task Dashboard
          </h1>

          <div className="flex items-center gap-4">
            {user && <span className="text-sm text-gray-600">{user.name}</span>}

            <button
              onClick={handleLogout}
              className="text-sm px-4 py-1.5 rounded-md bg-black text-white hover:bg-gray-800 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <TaskForm />

        <TaskList />
      </main>
    </div>
  );
}
