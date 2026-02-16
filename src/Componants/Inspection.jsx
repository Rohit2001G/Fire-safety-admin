import React from "react";
import "../Componants/Inspection.css";
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";
import Location from "../Assets/mini-location.svg";
import Date from "../Assets/mini-date.svg";
import user from "../Assets/mini-user.svg";


function Inspection() {
  return (
    <>
      <Navbar_admin />

      <div className="d-flex">
        <Menu />
        <div className="Inspection-container">
          <div className="Inspection-review">
            <p className="ms-3">Certificate Application Review</p>
            <div className="manual-blue">Manual Assignment</div>
          </div>
          <div className="d-flex">
            <div className="yellow-color-div">
              <p>
                147 <br />
                <span>Pending Review</span>
              </p>
            </div>
            <div className="purple-color-div">
              <p>
                89 <br />
                <span>Under Validation</span>
              </p>
            </div>
            <div className="pink-color-div">
              <p>
                23 <br />
                <span>Approved Today</span>
              </p>
            </div>
            <div className="green-color-div">
              <p>
                12 <br />
                <span>Requires Action</span>
              </p>
            </div>
          </div>
          <div className="Auto-Assignment">
            <div className="d-flex justify-content-between">
              Auto Assignment Engine
              <div className="Active-green">
                <div className="dot-green"></div>Active
              </div>
            </div>
            <div className="d-flex justify-content-between">
              <div className="purple-color-div">
                <p>
                  Properties in Queue <br />
                  <span>34</span>
                </p>
              </div>
              <div className="green-color-div">
                <p>
                  Available Inspectors <br />
                  <span>18</span>
                </p>
              </div>
              <div className="red-color-div">
                <p>
                  Avg. Assignment Time <br />
                  <span>2.3h</span>
                </p>
              </div>
            </div>
          </div>
          <div className="Scheduled-container">
            Scheduled-container
            <div className="Plaza-Hotel">
              <div className="d-flex">
                Grand Plaza Hotel
                <div className="Scheduled-purpule">Scheduled</div>
                <div className="HIGH-RISK-red">HIGH-RISK</div>
              </div>
              <div className="d-flex">
                <span>
                  <img src={Location} alt="" />
                  Victoria Island, Lagos
                  <br />
                  <img src={Date} alt="" />
                  Date <br />
                  Dec 5, 2024
                </span>
                <div className="mid-text">
                  Time: <br />
                  10:00 AM
                </div>
                <div className="end-text">
                  <img src={user} alt="" /> <span>Inspector</span> <br />
                  Inspector A. Okafor
                </div>
              </div>
              <div className='d-flex'>
                <div className="View-Details">View Details</div>
                <div className="Reschedule">Reschedule</div>
              </div>
            </div>
             <div className="Plaza-Hotel">
              <div className="d-flex">
               Tech Park Office Complex
                <div className="Progress-purpule">In Progress</div>
                <div className="MEDIUM-RISK-RISK-yellow">MEDIUM RISK</div>
              </div>
              <div className="d-flex">
                <span>
                  <img src={Location} alt="" />
                  Central Business District, Abuja
                  <br />
                  <img src={Date} alt="" />
                  Date <br />
                  Dec 5, 2024
                </span>
                <div className="mid-text">
                  Time: <br />
                  2:00 PM
                </div>
                <div className="end-text">
                  <img src={user} alt="" /> <span>Inspector</span> <br />
                  Inspector C. Musa
                </div>
              </div>
              <div className='d-flex'>
                <div className="View-Details1">View Details</div>
              </div>
            </div>
            <div className="Plaza-Hotel">
              <div className="d-flex">
               Shopping Mall Riverside
                <div className="Scheduled-purpule">Scheduled</div>
                <div className="HIGH-RISK-red">HIGH-RISK</div>
              </div>
              <div className="d-flex">
                <span>
                  <img src={Location} alt="" />
                  Port Harcourt, Rivers
                  <br />
                  <img src={Date} alt="" />
                  Date <br />
                  Dec 6, 2024
                </span>
                <div className="mid-text">
                  Time: <br />
                  09:00 AM
                </div>
                <div className="end-text">
                  <img src={user} alt="" /> <span>Inspector</span> <br />
                  Inspector B. Adeyemi
                </div>
              </div>
              <div className='d-flex'>
                <div className="View-Details">View Details</div>
                <div className="Reschedule">Reschedule</div>
              </div>
            </div>
            <div className="Plaza-Hotel">
              <div className="d-flex">
               Green Valley Apartments
                <div className="Assignment-yellow">Pending Assignment</div>
                <div className="LOW-RISK-green">LOW-RISK</div>
              </div>
              <div className="d-flex">
                <span>
                  <img src={Location} alt="" />
                  Lekki, Lagos
                  <br />
                  <img src={Date} alt="" />
                  Date <br />
                  Dec 6, 2024
                </span>
                <div className="mid-text">
                  Time: <br />
                  11:30 AM
                </div>
                <div className="end-text">
                  <img src={user} alt="" /> <span>Inspector</span> <br />
                  Not Assigned
                </div>
              </div>
              <div className='d-flex'>
                <div className="View-Details">View Details</div>
                <div className="Assign">Assign Inspector</div>
              </div>
            </div>
            
          </div>
          <div className="Inspector-Workload">
            <p className='mb-5'>Inspector Workload Distribution</p>
              
              <div className="Inspector-cards">
                <div className='d-flex justify-content-between'>
                <div className='left-flex'>
                  <div>Inspector A. Okafor </div>
                  <div className="Available-green">Available</div>
                  </div>
                <div className='right-flex'>
                <span>Rating <br /> <span className='star'>★</span>4.8</span>
                <div className="div-status"><div className="status-blue"></div></div>
                </div>
                </div>
                <div className="small-font">47 completed • 8 currently assigned</div>
                
              </div>
              <div className="Inspector-cards">
                <div className='d-flex justify-content-between'>
                <div className='left-flex'>
                  <div>Inspector B. Adeyemi </div>
                  <div className="Available-green">Available</div>
                  </div>
                <div className='right-flex'>
                <span>Rating <br /> <span className='star'>★</span>4.9</span>
                <div className="div-status"><div className="status-blue1"></div></div>
                </div>
                </div>
                <div className="small-font">42 completed • 6 currently assigned</div>
                
              </div>
              <div className="Inspector-cards">
                <div className='d-flex justify-content-between'>
                <div className='left-flex'>
                  <div>Inspector C. Musa </div>
                  <div className="Inspection-yellow">On Inspection</div>
                  </div>
                <div className='right-flex'>
                <span>Rating <br /> <span className='star'>★</span>4.7</span>
                <div className="div-status"><div className="status-blue2"></div></div>
                </div>
                </div>
                <div className="small-font">38 completed • 5 currently assigned</div>
                
              </div>
              <div className="Inspector-cards">
                <div className='d-flex justify-content-between'>
                <div className='left-flex'>
                  <div>Inspector D. Ibrahim </div>
                  <div className="Available-green">Available</div>
                  </div>
                <div className='right-flex'>
                <span>Rating <br /> <span className='star'>★</span>4.6</span>
                <div className="div-status"><div className="status-blue3"></div></div>
                </div>
                </div>
                <div className="small-font">35 completed • 7 currently assigned</div>
                
              </div>
            </div>
        </div>
      </div>
    </>
  );
}

export default Inspection;
