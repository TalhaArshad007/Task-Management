import React, { useEffect, useState } from "react";
import { FaHeart, FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";
import InputData from "./InputData";
import Toast from "./Toast";
import Loader from "./Loader";

const CardGrid = ({ home, status }) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [inputDiv, setInputDiv] = useState("hidden");
    const [updateData, setUpdateData] = useState(null);
    const [toast, setToast] = useState({ message: "", type: "", show: false });

    // Toast Handler
    const showToast = (message, type) => {
        setToast({ message, type, show: true });
    };

    const fetchTasks = async () => {
        const token = localStorage.getItem("token");
        if (!token) return;

        setLoading(true);
        try {
            const { data } = await axios.get("http://localhost:5000/api/tasks", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setTasks(data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Filter tasks based on props
    const filteredTasks = tasks.filter((task) => {
        if (home === "true") return true;
        if (status === "important") return task.important === true;
        if (status === "complete") return task.completed === true;
        if (status === "incomplete") return !task.completed;
        return true;
    });

    // Handle Complete/Incomplete Toggle
    const handleComplete = async (id, currentStatus) => {
        const token = localStorage.getItem("token");
        try {
            await axios.put(
                `http://localhost:5000/api/tasks/${id}`,
                { completed: !currentStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            showToast("Task Status Updated", "success");
            fetchTasks();
        } catch (error) {
            console.error("Error updating completion:", error);
            showToast("Error updating status", "error");
        }
    }

    // Handle Important Toggle
    const handleImportant = async (id, currentStatus) => {
        const token = localStorage.getItem("token");
        try {
            await axios.put(
                `http://localhost:5000/api/tasks/${id}`,
                { important: !currentStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            showToast("Task Importance Updated", "success");
            fetchTasks();
        } catch (error) {
            console.error("Error updating importance:", error);
            showToast("Error updating importance", "error");
        }
    }

    // Handle Delete
    const handleDelete = async (id) => {
        const token = localStorage.getItem("token");
        if (!window.confirm("Are you sure you want to delete this task?")) return; // Keeping confirm for safety

        try {
            await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            showToast("Task Deleted Successfully", "success");
            fetchTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
            showToast("Error deleting task", "error");
        }
    }

    // Handle Edit
    const handleEdit = (task) => {
        setUpdateData(task);
        setInputDiv("fixed");
    }

    return (
        <div className="relative">
            {toast.show && <Toast message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, show: false })} />}

            {loading ? (
                <Loader />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredTasks.length === 0 && <p className="text-gray-500 col-span-full text-center">No tasks found. Create one!</p>}

                    {filteredTasks.map((task, index) => (
                        <div
                            key={task._id || index}
                            className="bg-white rounded-lg shadow-lg p-4 relative hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
                        >
                            {/* Title */}
                            <h2 className="text-xl font-bold mb-2 break-words">{task.title}</h2>

                            {/* Icons */}
                            <div className="absolute top-4 right-4 flex space-x-2 text-gray-500 hover:text-gray-700">
                                {/* Important Icon */}
                                <button onClick={() => handleImportant(task._id, task.important)}>
                                    <FaHeart className={`cursor-pointer transition-colors duration-300 ${task.important ? "text-red-500" : "hover:text-red-500"}`} />
                                </button>

                                {/* Edit Icon */}
                                <button onClick={() => handleEdit(task)}>
                                    <FaEdit className="cursor-pointer hover:text-blue-500 transition-colors duration-300" />
                                </button>

                                {/* Delete Icon */}
                                <button onClick={() => handleDelete(task._id)}>
                                    <FaTrash className="cursor-pointer hover:text-red-700 transition-colors duration-300" />
                                </button>
                            </div>

                            {/* Description */}
                            <p className="text-gray-600 mb-4 break-words">{task.description}</p>

                            {/* Status Button */}
                            <div className="mt-auto">
                                <button
                                    onClick={() => handleComplete(task._id, task.completed)}
                                    className={`px-4 cursor-pointer py-2 rounded text-white font-semibold transition-colors duration-300 ${task.completed ? "bg-green-600 hover:bg-green-700" : "bg-red-500 hover:bg-red-600"}`}
                                >
                                    {task.completed ? "Completed" : "Incomplete"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Edit Modal */}
            <InputData
                inputDiv={inputDiv}
                setInputDiv={setInputDiv}
                updateData={updateData}
                setUpdateData={setUpdateData}
            />
        </div>
    );
};

export default CardGrid;
