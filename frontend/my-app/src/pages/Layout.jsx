import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const Layout = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
        }
    }, [navigate]);

    return (
        <div className="flex min-h-screen">

            {/* Sidebar */}
            <div className="w-[18%] md:w-[20%]">
                <Sidebar />
            </div>


            {/* Body */}
            <div className="flex-1 bg-gray-300 p-6">
                <Outlet />
            </div>

        </div>
    );
};

export default Layout;
