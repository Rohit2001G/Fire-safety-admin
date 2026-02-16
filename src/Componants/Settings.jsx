import React from "react";
// import { Link } from "react-router-dom";
import "../Componants/Settings.css";
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";
import SLogo1 from "../Assets/sLogo1.svg";
import SLogo2 from "../Assets/sLogo2.svg";
import SLogo3 from "../Assets/sLogo3.svg";
import SLogo4 from "../Assets/sLogo4.svg";
import SLogo5 from "../Assets/sLogo5.svg";
import SLogo6 from "../Assets/sLogo6.svg";

function Settings() {
  return (
    <>
      <Navbar_admin />

      <div className="d-flex">
        <Menu />
        <div className="Settings-container">
          <div className="Settings-text">
            <p className="ms-3">System Settings & Configuration</p>
          </div>
          <div className="d-flex justify-content-between">
            <div className="system-cards">
              <img src={SLogo1} alt="" className="ms-3" />
              <p className="mt-2 mb-1">Rule Engine Configuration </p>
              <span>
                Configure risk assessment rules and certification criteria{" "}
                <br />
                <ul>
                  <li>Property risk classification rules</li>
                  <li>Compliance scoring algorithms</li>
                  <li>Auto-assignment logic</li>
                  <li>Penalty calculation rules</li>
                </ul>
              </span>
              <div className="Configure-purple">Configure</div>
            </div>
            <div className="system-cards">
              <img src={SLogo2} alt="" className="ms-3" />
              <p className="mt-2 mb-1">Checklist Configuration </p>
              <span>
                Manage compliance checklists by property type <br />
                <ul>
                  <li>Hotel compliance requirements</li>
                  <li>Residential requirements</li>
                  <li>Industrial requirements</li>
                  <li>Commercial requirement</li>
                </ul>
              </span>
              <div className="Configure-purple">Configure</div>
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <div className="system-cards">
              <img src={SLogo3} alt="" className="ms-3" />
              <p className="mt-2 mb-1">Notification Templates </p>
              <span>
                Configure email and SMS notification templates <br />
                <ul>
                  <li>Application submission notifications</li>
                  <li>Inspection scheduling alerts</li>
                  <li>Certificate approval notifications</li>
                  <li>Renewal reminder templates</li>
                </ul>
              </span>
              <div className="Configure-purple">Configure</div>
            </div>
            <div className="system-cards">
              <img src={SLogo4} alt="" className="ms-3" />
              <p className="mt-2 mb-1">User & Role Management </p>
              <span>
                Manage admin users and access permissions <br />
                <ul>
                  <li>Federal level administrators</li>
                  <li>State level administrators</li>
                  <li>LGA level users</li>
                  <li>Role-based permissions</li>
                </ul>
              </span>
              <div className="Configure-purple">Configure</div>
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <div className="system-cards">
              <img src={SLogo5} alt="" className="ms-3" />
              <p className="mt-2 mb-1">Activity Logs </p>
              <span>
                View and audit system activity logs
                <br />
                <ul>
                  <li>User login history</li>
                  <li>Application modifications</li>
                  <li>Payment transactions</li>
                  <li>System changes audit trail</li>
                </ul>
              </span>
              <div className="Configure-purple">Configure</div>
            </div>
            <div className="system-cards">
              <img src={SLogo6} alt="" className="ms-3" />
              <p className="mt-2 mb-1">System Configuration </p>
              <span>
                General system settings and preferences
                <br />
                <ul>
                  <li>Payment gateway settings</li>
                  <li>Revenue split configuration</li>
                  <li>System maintenance mode</li>
                  <li>Backup and recovery</li>
                </ul>
              </span>
              <div className="Configure-purple">Configure</div>
            </div>
          </div>

          <div className="Fee-Structure">
            <span className="">Fee Structure Configuration</span>
            <div className="title">
              <p className="">Service Type </p>
              <p className=""> Tier 1 (Low Risk) </p>
              <p className=""> Tier 2 (Medium Risk) </p>
              <p className=""> Tier 3 (High Risk) </p>
              <p className="me-5"> Actions </p>
            </div>
            <div className="sub-title">
              <p>Registration Fee </p>
              <p className="me-4"> ₦50,000 </p>
              <p className="ms-3 me-4"> ₦50,000 </p>
              <p className="ms-3 me-4"> ₦50,000 </p>
              <p className="text-primary me-5 pe-2">Edit</p>
            </div>
            <div className="sub-title">
              <p>Inspection Fee </p>
              <p className="me-4 ms-3"> ₦100,000 </p>
              <p className="ms-3 me-4"> ₦150,000 </p>
              <p className="ms-3 me-4"> ₦250,000 </p>
              <p className="text-primary me-5 pe-2">Edit</p>
            </div>
            <div className="sub-title">
              <p>Renewal Fee </p>
              <p className="me-4 ms-4">  ₦75,000 </p>
              <p className="ms-3 me-4">  ₦120,000  </p>
              <p className="ms-3 me-4">  ₦200,000 </p>
              <p className="text-primary me-5 pe-2">Edit</p>
            </div>
            <div className="sub-title">
              <p>Re-inspection Fee </p>
              <p className="me-3">    ₦50,000</p>
              <p className="ms-4 me-4">  ₦75,000 </p>
              <p className="ms-4 me-4">     ₦120,000</p>
              <p className="text-primary me-5 pe-2">Edit</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Settings;
