import React, { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import axios from "axios";

const InputData = ({ inputDiv, setInputDiv, updateData, setUpdateData }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    // Populate fields when updateData changes (Edit Mode)
    useEffect(() => {
        if (updateData) {
            setTitle(updateData.title);
            setDescription(updateData.description);
        } else {
            setTitle("");
            setDescription("");
        }
    }, [updateData]);

    const handleSubmit = async () => {
        if (!title || !description) return alert("All fields are required");

        const token = localStorage.getItem("token");

        try {
            if (updateData) {
                // UPDATE Existing Task
                await axios.put(
                    `http://localhost:5000/api/tasks/${updateData._id}`,
                    { title, description },
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                alert("Task Updated Successfully");
            } else {
                // CREATE New Task (If needed here later, but mainly for Edit now)
                await axios.post(
                    "http://localhost:5000/api/tasks",
                    { title, description },
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                alert("Task Added Successfully");
            }

            setInputDiv("hidden");
            setUpdateData(null); // Clear edit state
            setTitle("");
            setDescription("");
            window.location.reload(); // Simple refresh to show changes (or use Context later)
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        }
    };

    return (
        <>
            <div className={`${inputDiv} fixed top-0 left-0 bg-gray-600 opacity-50 h-screen w-full`}></div>
            <div className={`${inputDiv} fixed top-0 left-0 flex items-center justify-center h-screen w-full`}>
                <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-xl relative text-white">
                    <button
                        className="absolute top-4 right-4 text-2xl hover:text-red-500"
                        onClick={() => {
                            setInputDiv("hidden");
                            setUpdateData(null);
                        }}
                    >
                        <FaTimes />
                    </button>

                    <h2 className="text-2xl font-bold mb-6">{updateData ? "Update Task" : "Create Task"}</h2>

                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Title"
                            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <textarea
                            rows="5"
                            placeholder="Description"
                            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        ></textarea>

                        <button
                            className="w-full bg-blue-500 py-3 rounded hover:bg-blue-600 font-bold text-lg"
                            onClick={handleSubmit}
                        >
                            {updateData ? "Update" : "Submit"}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default InputData;
