import api from "../../services/api.js";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  async (_, thunkAPI) => {
    try {
      console.log("fretch request goin");

      const res = await api.get("/tasks");
      console.log(res.data);

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);

export const createTask = createAsyncThunk(
  "tasks/create",
  async (data, thunkAPI) => {
    try {
      const res = await api.post("/tasks/create", data);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data.message);
    }
  },
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id, thunkAPI) => {
    try {
      await api.delete(`/tasks/${id}`);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data.message);
    }
  },
);

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    error: null,

    list: [],
    loading: {
      fetch: false,
      add: false,
      delete: false,
      update: false,
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state, action) => {
        state.loading.fetch = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading.fetch = false;
        state.list = action.payload.tasks;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        console.log(action.payload.error);

        state.loading.fetch = false;
        state.error = action.payload.error;
      })
      .addCase(createTask.pending, (state, action) => {
        state.loading.add = true;
      })
      .addCase(createTask.fulfilled, (state, action) => {
          state.loading.add = false;
        state.list.push(action.payload.data);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading.add=false;
        state.error = action.payload;

      })
      .addCase(deleteTask.pending, (state, action) => {
        state.loading.delete = true;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.loading.delete = false;
        state.list = state.list.filter((task) => task._id !== action.payload);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading.delete = false;
        state.error = action.payload;
      });
  },
});
export default taskSlice.reducer;
