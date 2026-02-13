import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { loginUser } from "./authSlice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.auth);
const navigate=useNavigate()
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
    await dispatch(loginUser(form)).unwrap();
    toast.success("logged In")
       navigate("/")
    }catch(error){
           toast.error(error)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">

        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition"
              placeholder="you@example.com"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition"
              placeholder="••••••••"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

        </form>

      </div>
    </div>
  );
}
