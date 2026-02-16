import React from "react";
import "../Componants/Menu.css";
import { NavLink } from "react-router-dom";
import Dashbord from "../Assets/Dashboard.svg";
import certificate from "../Assets/certificate.svg";
import Enforcement from "../Assets/Enforcement.svg";
import Inspection from "../Assets/managment.svg";
import Payments from "../Assets/$.svg";
import Report from "../Assets/reports.svg";
import Group44 from "../Assets/Group 44.svg";
import user from "../Assets/user.svg";
import Location from "../Assets/location.svg";
import Settings from "../Assets/setting.svg";

function Menu() {
  return (
    <>
      <div className="admin-menu-container">
        <NavLink to="/Dashboard">
        
            <img src={Dashbord} alt="" className="me-2 dash" />
            Dashboard
          
        </NavLink>
        
          <div className="mt-4">
            <NavLink to="/Certificate">
            <img src={certificate} alt="" className="me-2 certificate" />
            Certificate Review
            </NavLink>
          </div>
        <div className="mt-4">
        <NavLink to="/Inspection">
          <img src={Inspection} alt="" className="me-2" />
           Inspection <span className="ms-4"> Management</span>
          </NavLink>
        </div>
          <div className="mt-4">
        <NavLink to="/Enforcement">
            <img src={Enforcement} alt="" className="me-2" />
            Enforcement
        </NavLink>
          </div>
          <div className="mt-4">
        <NavLink to="/Payments">
            <img src={Payments} alt="" className="me-2" />
            Payments & Finance
        </NavLink>
          </div>
          <div className="mt-4">
        <NavLink to="/Report">
            <img src={Report} alt="" className="me-2" />
            Reports
        </NavLink>
          </div>
        <hr className="menu-hr" />

        <span className="menu-span">MANAGEMENT</span>
          <div className="mt-4">
        <NavLink to="/Property">
            <img src={Group44} alt="" className="me-2" />
            Property Database
        </NavLink>
          </div>
          <div className="mt-4">
        <NavLink to="/Inspector">
            <img src={user} alt="" className="me-2" />
            Inspector <span className="ms-4"> Management</span>
        </NavLink>
          </div>
        <div className="mt-4">
        <NavLink to='/State_Management'>
          <img src={Location} alt="" className="me-2" />
          State Management
        </NavLink>
        </div>
        <div className="mt-4">
        <NavLink to='/User_Management'>
          <img src={user} alt="" className="me-2" />
          User Management
        </NavLink>
        </div>
        <hr className="menu-hr" />
        <div className="mt-4">
        <NavLink to='/Settings'>
          <img src={Settings} alt="" className="me-2" />
          Settings
        </NavLink>
        </div>
      </div>
    </>
  );
}

export default Menu;
