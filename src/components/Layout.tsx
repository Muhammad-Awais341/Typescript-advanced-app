// components/Layout.tsx
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Register from "./Register";
import LoginForm from "./LoginForm";

const Layout = () => {
  return (
    <div className='layout'>
      <Navbar />

      {/* Auth section under navbar */}
      <div style={{ margin: "20px" }}>
        <h2>User Access</h2>
        <Register />
        <LoginForm />
      </div>

      <div className='main-content'>
        <Sidebar />
        <div className='content'>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
