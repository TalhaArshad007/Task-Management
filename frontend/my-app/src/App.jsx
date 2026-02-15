import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Important from "./pages/Important";
import Alltask from "./pages/Alltask";
import Complete from "./pages/Complete";
import Incomplete from "./pages/Incomplete";
import Create from "./pages/Create";
import Signup from "./pages/Signup";
import Login from "./pages/Login";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Signup />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Layout Route - Protected Dashboard */}
        <Route path="/dashboard" element={<Layout />}>
          {/* Default page */}
          <Route index element={<Alltask />} />

          {/* Sidebar ke links */}
          <Route path="create" element={<Create />} />
          <Route path="important" element={<Important />} />
          <Route path="all" element={<Alltask />} />
          <Route path="complete" element={<Complete />} />
          <Route path="incomplete" element={<Incomplete />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
