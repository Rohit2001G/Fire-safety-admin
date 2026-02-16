import React from "react";
import { useNavigate } from "react-router-dom";
import "../Componants/Navbar_admin.css";
import AdminLogo from "../Assets/admin-main-logo.svg";
import logout from "../Assets/logout.png";

function Navbar_admin() {
  const navigate= useNavigate();

  const handelLogout=()=>{
    navigate('/')
  }
  return (
    <>
      <div className="dash-nav-container">
        <div className="div-left">
          <img src={AdminLogo} alt="" className="dashbord-logo1" />
          <div className="ms-3">
            <p className="text-uper m-0 p-0">Fire Safety Compliance Portal</p>
            <p className="text-lower m-0 p-0">
              Federal Ministry of Interior - Property Owner Dashboard
            </p>
          </div>
        </div>
        <div className="div-right">
          <p className="mt-4 p-0">
            Admin Officer
            <br />
            <span>Federal Level Access</span>
          </p>

          
            <button
              type="button"
              class="logout-btn btn btn-secondary btn-sm ms-3"
              onClick={handelLogout}
            >
              <img src={logout} className="" alt="" />
              Logout
            </button>
          
        </div>
      </div>
    </>
  );
}

export default Navbar_admin;
