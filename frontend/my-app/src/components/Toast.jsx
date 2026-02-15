import React, { useEffect } from "react";
import { FaCheckCircle, FaExclamationCircle, FaTimes } from "react-icons/fa";

const Toast = ({ message, type, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const bgColor = type === "success" ? "bg-green-600" : "bg-red-600";
    const Icon = type === "success" ? FaCheckCircle : FaExclamationCircle;

    return (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg text-white transition-all transform duration-500 ease-in-out hover:scale-105 ${bgColor}`}>
            <Icon className="text-xl" />
            <span className="font-semibold">{message}</span>
            <button onClick={onClose} className="ml-4 opacity-70 hover:opacity-100">
                <FaTimes />
            </button>
        </div>
    );
};

export default Toast;
