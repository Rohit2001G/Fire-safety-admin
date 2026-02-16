import React from "react";
// import { Link } from "react-router-dom";
import "../Componants/Inspector.css";
import NavbarAdmin from "./Navbar_admin";
import Menu from "./Menu";
// import BlueEyes from "../Assets/blue-eyes.svg";
// import Exclimination from "../Assets/exclimination.svg";
// import Refresh from "../Assets/refresh.svg";

function Inspector() {
  return (
    <>
      <NavbarAdmin />

      <div className="d-flex">
        <Menu />
        <div className="Inspector-container">
          <div className="Inspector-Management">
            <p className="ms-3">Inspector Management</p>
            <div className="Add-blue">+ Add Inspector</div>
          </div>
          <div className="d-flex">
            <div className="purple-color-div">
              <p>
                48 <br />
                <span>Total Inspectors</span>
              </p>
            </div>
            <div className="green-color-div">
              <p>
                18 <br />
                <span>Available</span>
              </p>
            </div>
            <div className="pink-color-div">
              <p>
                23 <br />
                <span>On Assignment</span>
              </p>
            </div>
            <div className="brown-color-div">
              <p>
                7 <br />
                <span>On Leave</span>
              </p>
            </div>
          </div>

          <div className="Inspector-Performance shadow">
            Inspector Performance Leaderboard
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle1">1</div>
                  <div className="ms-3">
                    Inspector B. Adeyemi <br />
                    FCT Abuja
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-5">
                    Inspections <br />
                    42
                  </div>

                  <div className="me-5">
                    Rating <br />
                    <span>★</span>4.9
                  </div>
                  <div className="me-2">
                    Efficiency <br />
                    95%
                  </div>
                </div>
              </div>
            </div>
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle2">2</div>
                  <div className="ms-3">
                    Inspector A. Okafor <br />
                    Lagos
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-5">
                    Inspections <br />
                    47
                  </div>

                  <div className="me-5">
                    Rating <br />
                    <span>★</span>4.8
                  </div>
                  <div className="me-2">
                    Efficiency <br />
                    92%
                  </div>
                </div>
              </div>
            </div>
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle3">3</div>
                  <div className="ms-3">
                    Inspector C. Musa <br />
                    Kano
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-5">
                    Inspections <br />
                    38
                  </div>

                  <div className="me-5">
                    Rating <br />
                    <span>★</span>4.7
                  </div>
                  <div className="me-2">
                    Efficiency <br />
                    89%
                  </div>
                </div>
              </div>
            </div>
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle4">4</div>
                  <div className="ms-3">
                    Inspector D. Ibrahim <br />
                    Rivers
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-5">
                    Inspections <br />
                    35
                  </div>

                  <div className="me-5">
                    Rating <br />
                    <span>★</span>4.6
                  </div>
                  <div className="me-2">
                    Efficiency <br />
                    87%
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="All-Inspectors shadow">
            All Inspectors
            <div className="title shadow">
              <p>Inspector </p>
              <p> State </p>
              <p>Specialization</p>
              <p> Total Inspections </p>
              <p> This Month </p>
              <p className="me-5"> Rating</p>
              <p> Status </p>
              <p className="me-4"> Actions </p>
            </div>
            <div className="sub-title shadow">
              <p>Inspector A. Okafor </p>
              <p className="me-3"> Lagos </p>
              <p className="me-4"> Hotels & Hospitality </p>
              <p className="me-5 ms-3"> 234 </p>
              <p className="ms-5"> 47</p>
              <p className="ms-5"><span>★</span>4.8</p>
              <p className="ms-5">
                <div className="Assignment-blue"> On Assignment </div>
              </p>

              <p className="text-primary me-4"> View</p>
            </div>
            <div className="sub-title shadow">
              <p>Inspector B. Adeyemi </p>
              <p className="me-2"> FCT Abuja </p>
              <p className="me-5"> Commercial Buildings </p>
              <p className="me-5"> 198 </p>
              <p className="ms-5 me-3"> 42</p>
              <p className="ms-5 me-3"><span>★</span>4.9</p>
              <p className="ms-5 me-5">
                <div className="Available-green"> Available </div>
              </p>

              <p className="text-primary me-4"> View</p>
            </div>
            <div className="sub-title shadow">
              <p>Inspector C. Musa </p>
              <p className="me-3 ms-2"> Kano </p>
              <p className="me-2 ms-2"> Industrial Facilities </p>
              <p className="me-4 ms-5"> 167 </p>
              <p className="ms-5 me-4"> 38</p>
              <p className="ms-4"><span>★</span>4.7</p>
              <p className="ms-5">
                <div className="Assignment-blue"> On Assignment </div>
              </p>

              <p className="text-primary me-4"> View</p>
            </div>
            <div className="sub-title shadow">
              <p>Inspector D. Ibrahim </p>
              <p className="me-2 ms-2"> Rivers </p>
              <p className="me-5 ms-3"> Residential Complexes</p>
              <p className="me-5"> 145 </p>
              <p className="ms-5 me-3"> 35</p>
              <p className="ms-5 me-3"><span>★</span>4.6</p>
              <p className="ms-5 me-5">
                <div className="Available-green"> Available </div>
              </p>

              <p className="text-primary me-4"> View</p>
            </div>
          </div>
          <div className="Inspector-Training-container shadow">
            Inspector Training & Certification
            <div className="d-flex justify-content-between">
              <div className="Inspector-Training shadow">
                Upcoming Training Sessions
                <div className="blue-card">
                  <div>
                    NFPA Standards Update 2024 <br />
                    Dec 15, 2024
                  </div>
                  <div>24 enrolled</div>
                </div>
                <div className="blue-card">
                  <div>
                    Advanced Fire System Testing <br />
                    Jan 10, 2025
                  </div>
                  <div>18 enrolled</div>
                </div>
                <div className="blue-card">
                  <div>
                    Digital Inspection Tools <br />
                    Jan 20, 2025
                  </div>
                  <div>30 enrolled</div>
                </div>
              </div>
              <div className="Inspector-Training1 shadow">
                Certification Status
                <div className="d-flex justify-content-between">
                  <div className="mt-3 mb-1">
                    <span>NFPA Certified</span>
                  </div>
                  <div className="mt-3">
                    <span>42/48</span>
                  </div>
                </div>
                <div className="status-gray">
                  <div className="status-green1"></div>
                </div>
                <div className="d-flex justify-content-between">
                  <div className="mt-3  mb-1">
                    <span>British Standards Certified</span>
                  </div>
                  <div className="mt-3">
                    <span>38/48</span>
                  </div>
                </div>
                <div className="status-gray">
                  <div className="status-green2"></div>
                </div>
                <div className="d-flex justify-content-between">
                  <div className="mt-3 mb-1">
                    <span>Digital Tools Trained</span>
                  </div>
                  <div className="mt-3">
                    <span>48/48</span>
                  </div>
                </div>
                <div className="status-gray">
                  <div className="status-green3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Inspector;
