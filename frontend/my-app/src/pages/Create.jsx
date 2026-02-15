import React, { useState } from "react";
import axios from "axios";

const Create = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must login first!");
      setLoading(false);
      return;
    }

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/tasks",
        { title, description },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Task Created Successfully!");
      console.log(data);

      setTitle("");
      setDescription("");
    } catch (error) {
      console.error(error);
      alert("Error creating task: " + error.response?.data?.message || error.message);
    }

    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center h-full p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Create Task</h2>

        <div className="mb-4">
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title"
            className="w-full px-4 py-2 border rounded-lg"
            required
          />
        </div>

        <div className="mb-4">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            className="w-full px-4 py-2 border rounded-lg resize-none"
            rows={4}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className={`w-full cursor-pointer py-2 px-4 rounded-lg transition-colors ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-gray-900 text-white hover:bg-blue-600"
          }`}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create"}
        </button>
      </form>
    </div>
  );
};

export default Create;
