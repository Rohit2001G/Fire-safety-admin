import React from "react";
// import { Link } from "react-router-dom";
import "../Componants/User_Management.css";
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";
import Delete from "../Assets/Groupdelet.svg";
import Roleblue from "../Assets/role-blue.svg";
// import Refresh from "../Assets/refresh.svg";

function User_Management() {
  return (
    <>
      <Navbar_admin />

      <div className="d-flex">
        <Menu />
        <div className="User-container">
          <div className="User-Management">
            <p className="ms-3">User Management</p>
            <div className="Add-blue">+ Add New User</div>
          </div>
          <div className="d-flex">
            <div className="purple-color-div">
              <p>
                245 <br />
                <span>Total Users</span>
              </p>
            </div>
            <div className="green-color-div">
              <p>
                12 <br />
                <span>Federal Level</span>
              </p>
            </div>
            <div className="yellow-color-div">
              <p>
                108 <br />
                <span>State Level</span>
              </p>
            </div>
            <div className="red-color-div">
              <p>
                125
                <br />
                <span>LGA Level</span>
              </p>
            </div>
          </div>

          <div className="System-Users">
            <span className="ms-3">System Users</span>
            <div className="title">
              <p className="me-4">Name </p>
              <p className="ms-5 me-5"> Email </p>
              <p className="ms-5">Role</p>
              <p className="ms-4"> Access Level </p>
              <p> Location </p>
              <p> Status</p>
              <p> Last Active </p>
              <p> Actions </p>
            </div>
            <div className="sub-title">
              <p>Admin Officer A </p>
              <p className="me-3 ms-5"> admin.a@federalfire.gov.ng </p>
              <p className="me-2 ms-2"> Administrator</p>
              <div className="Federal-purple ms-3 me-4">Federal</div>
              <p className="ms-5 me-4"> Abuja HQ </p>
              <div className="active-green ms-2 me-4">active</div>
              <p className="ms-3 me-4">2 hours ago</p>
              <p className="text-primary me-4">
                <img src={Delete} alt="" />
              </p>
            </div>
            <div className="sub-title">
              <p>State Coordinator Lagos </p>
              <p className="me-4 ms-2"> lagos@federalfire.gov.ng </p>
              <p className="me-4"> State Coordinator </p>
              <div className="Federal-purple me-5">State</div>
              <p className=" me-5 ms-3"> Lagos </p>
              <div className="active-green ms-1 me-4">active</div>
              <p className="ms-4 me-5"> 1 day ago</p>
              <p className="text-primary me-4">
                <img src={Delete} alt="" />
              </p>
            </div>
            <div className="sub-title">
              <p>Inspector B. Adeyemi </p>
              <p className="me-4 ms-4"> b.adeyemi@federalfire.gov.ng </p>
              <p className="me-5"> Inspector </p>
              <div className="Federal-purple me-5 ms-4">State</div>
              <p className=" me-5 ms-3"> FCT Abuja </p>
              <div className="active-green ms-1 me-4">active</div>
              <p className="ms-4 me-5"> 3 hours ago</p>
              <p className="text-primary me-4">
                <img src={Delete} alt="" />
              </p>
            </div>
            <div className="sub-title">
              <p className="me-4">LGA Officer Ikeja </p>
              <p className="me-4 ms-4"> ikeja@federalfire.gov.ng </p>
              <p className="me-5 ms-5"> LGA Officer </p>
              <div className="Federal-purple me-5 ms-4">LGA</div>
              <p className=" me-5 ms-3"> Ikeja, Lagos </p>
              <div className="inactive-gray ms-1 me-4">inactive</div>
              <p className="ms-4 me-5"> 1 week ago </p>
              <p className="text-primary me-4">
                <img src={Delete} alt="" />
              </p>
            </div>
          </div>
          <div className="Role-Based">
            Role-Based Permissions
            <div className="d-flex justify-content-between">
              <div className="Role-based-card">
                <img src={Roleblue} alt="" /> Federal Administrator
                <div className="d-flex align-items-center mt-3">
                  <div className="circle-green"></div>
                  <span>Full system access</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>National dashboard view</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>All state data access</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>Revenue management</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>System configuration</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>User management</span>
                </div>
              </div>
              <div className="Role-based-card">
                <img src={Roleblue} alt="" />     State Coordinator
                <div className="d-flex align-items-center mt-3">
                  <div className="circle-green"></div>
                  <span>State-level dashboard</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>Certificate review</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>Inspection management</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>State revenue view</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>Inspector assignment</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>State reporting</span>
                </div>
              </div>
              <div className="Role-based-card">
                <img src={Roleblue} alt="" />     LGA Officer
                <div className="d-flex align-items-center mt-3">
                  <div className="circle-green"></div>
                  <span>LGA-level dashboard</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>Application review</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>Local inspections</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>Basic reporting</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div className="circle-green"></div>
                  <span>Certificate verification</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default User_Management;
