import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createTask } from "./taskSlice";
import { toast } from "sonner";

export default function TaskForm() {

  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.tasks);

  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

   try{
    await  dispatch(createTask({ title })).unwrap();
    setTitle("");
    toast.success("Task added")
   }catch(error){
    toast.error("error, task not added")
   }
  };

  return (
    <div className="bg-white shadow-sm rounded-xl p-6 mb-6">
      
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Add New Task
      </h3>

      <form
        onSubmit={handleSubmit}
        className="flex gap-3"
      >

        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition"
        />

        <button
          type="submit"
          disabled={loading.add}
          className="px-5 py-2 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition disabled:opacity-60"
        >
          {loading.add? "Adding..." : "Add"}
        </button>

      </form>
    </div>
  );
}
