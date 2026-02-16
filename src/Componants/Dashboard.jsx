import React from "react";
import "../Componants/Dashboard.css";
// import { Link } from 'react-router-dom';
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";
import logo1 from "../Assets/dashbord-logo1.png";
import logo3 from "../Assets/dashbord-logo3.png";
import logo4 from "../Assets/dashbord-logo4.png";
import logo5 from "../Assets/dashbord-logo5.png";
import dollar from "../Assets/$-green.svg";
import user from "../Assets/user-blue.svg";

function Dashboard() {
  return (
    <>
      <Navbar_admin />
      <div className="d-flex">
        <Menu />
        <div className="dashbord-main">
          <div className="welcome-customer">
            <div>
              <p className="fs-4 pt-1 m-0">
                National Fire Safety Command Center
              </p>
              <p className="welcome-p2">
                Real-time oversight of fire safety compliance across Nigeria
              </p>
            </div>
          </div>
          <div className="cards-container-dashbord">
            <div className="card1-dashbord">
              <img src={logo1} height="24" alt="" />
              <p className="m-0 fs-5">12,456</p>
              <p className="logo-small-text">
                Total Properties <br />
                +234 this month
              </p>
            </div>
            <div className="card1-dashbord">
              <img src={logo5} height="24" alt="" />
              <p className="m-0 pt-1 fs-5">8,923</p>
              <p className="logo-small-text">
                Active Certificates <br />
                +156 this month
              </p>
            </div>
            <div className="card1-dashbord">
              <img src={logo3} height="24" alt="" />
              <p className="m-0 pt-1 fs-5">387</p>
              <p className="logo-small-text">
                Pending Review <br />
                47 urgent
              </p>
            </div>
            <div className="card1-dashbord">
              <img src={logo4} height="24" alt="" />
              <p className="m-0 pt-1 fs-5">1,146</p>
              <p className="logo-small-text">
                Non-Compliant <br />
                Requires action
              </p>
            </div>
          </div>

          <div className="d-flex gx-3">
            <div className="dashbord-left shadow-lg">
              <div className="d-flex justify-content-between">
                <p>
                  <span>Revenue Overview</span>
                </p>
                <div>
                  <img src={dollar} className="pe-5" alt="" />
                </div>
              </div>
              <div className="total-revenue">
                <p>Total Revenue (2024) </p>
                <div className="pe-4 me-2"> ₦2.4B</div>
              </div>
              <div className="status-bar"></div>
              <div className="total-revenue">
                <p>Government Share (60%) </p>
                <div className="pe-4 me-2"> ₦1.44B</div>
              </div>
              <div className="status-bar-gray">
                {" "}
                <div className="status-bar-green"></div>
              </div>
              <div className="total-revenue">
                <p>HF Fire Share (40%) </p>
                <div className="pe-4 me-2"> ₦960M</div>
              </div>
              <div className="status-bar-gray">
                <div className="status-bar-blue"></div>
              </div>
              <div className="total-revenue">
                <p>December Revenue </p>
                <div className="pe-4 me-2"> ₦185M</div>
              </div>
              <div className="status-bar-gray">
                <div className="status-bar-purple"></div>
              </div>
            </div>
            <div className="dashbord-right shadow-lg">
              <div className="d-flex justify-content-between">
                <p>Inspector Performance</p>
                <div>
                  <img src={user} className="pe-2" alt="" />
                </div>
              </div>
              <div className="div-blur">
                <p>
                  Inspector A. Okafor <br />
                  47 inspections
                </p>
                <p className="me-3">
                  <span>★</span>4.8
                </p>
              </div>
              <div className="div-blur">
                <p>
                  Inspector B. Adeyemi <br />
                  42 inspections
                </p>
                <p className="me-3">
                  <span>★</span>4.8
                </p>
              </div>
              <div className="div-blur">
                <p>
                  Inspector C. Musa <br />
                  38 inspections
                </p>
                <p className="me-3">
                  <span>★</span>4.8
                </p>
              </div>
              <div className="div-blur">
                <p>
                  Inspector D. Ibrahim <br />
                  35 inspections
                </p>
                <p className="me-3">
                  <span>★</span>4.8
                </p>
              </div>
            </div>
          </div>
          <div className="state-level-container">
            State-Level Performance
            <div className="title">
                <p>State</p>
                <p>Total Properties </p>
                <p className='pe-4'>Certified</p>
                <p className='pe-5'>Pending</p>
                <p className='pe-5 me-5'>Revenue</p>
                <p className='me-5 pe-5'>Compliance Rate</p>
            </div>
            <div className="sub-title">
                <p>Lagos</p>
                <p className='pe-4'>4,523</p>
                <p className='pe-4'>3,421</p>
                <p className='pe-4'>102</p>
                <p className='pe-4'>₦850M</p>
                    <div className='d-flex align-items-center'>
                <div className="status-gray">
                    <div className="status-green"></div>
                </div>
                75.6%
                </div>
            </div>
            <div className="sub-title">
                <p>FCT Abuja</p>
                <p className='pe-4'>2,156</p>
                <p className='pe-4'>1,687</p>
                <p className='pe-4'>67</p>
                <p className='pe-4'>₦520M</p>
                    <div className='d-flex align-items-center'>
                <div className="status-gray">
                    <div className="status-green1"></div>
                </div>
                78.2%
                </div>
            </div>
            <div className="sub-title">
                <p>Rivers</p>
                <p className='pe-4'>1,834</p>
                <p className='pe-4'>1,245</p>
                <p className='pe-4'>89</p>
                <p className='pe-4'>₦380M</p>
                    <div className='d-flex align-items-center'>
                <div className="status-gray">
                    <div className="status-orange"></div>
                </div>
                67.9%
                </div>
            </div>
            <div className="sub-title">
                <p>Kano</p>
                <p className='pe-4'>1,678</p>
                <p className='pe-4'>1,123</p>
                <p className='pe-4'>95</p>
                <p className='pe-4'>₦325M</p>
                    <div className='d-flex align-items-center'>
                <div className="status-gray">
                    <div className="status-orange1"></div>
                </div>
                66.9%
                </div>
            </div>
            <div className="sub-title">
                <p>Oyo</p>
                <p className='pe-4'>1,265</p>
                <p className='pe-4'>847</p>
                <p className='pe-4'>62</p>
                <p className='pe-4'>₦245M</p>
                    <div className='d-flex align-items-center'>
                <div className="status-gray">
                    <div className="status-orange2"></div>
                </div>
                67%
                </div>
            </div>
          </div>
          <div className="d-flex">
            <div className="dashbord-Recent-Applications shadow-lg">
              
                <p> <span>Recent Applications </span></p>
                
              <div className="div-blur1">
                <div className='d-flex align-items-center'>
                    <div className='note-blue'></div>
                <div>
                  Grand Plaza Hotel - Lagos
                </div>
                </div>
                <div className='d-flex align-items-center'>
                <div className='neno-approved'>Approved
                </div>
                <div className='neno-text'>15 minutes ago</div>
                </div>
                
              </div>
              <div className="div-blur1">
                <div className='d-flex align-items-center'>
                    <div className='note-yellow'></div>
                <div>
                 Tech Park Office - Abuja
                </div>
                </div>
                <div className='d-flex align-items-center'>
                <div className='neno-Inspection'>Inspection Scheduled
                </div>
                <div className='neno-text2'>1 hour ago</div>
                </div>
                
              </div>
              <div className="div-blur1">
                <div className='d-flex align-items-center'>
                    <div className='note-red'></div>
                <div>
                 Shopping Mall - Port Harcourt
                </div>
                </div>
                <div className='d-flex align-items-center'>
                <div className='neno-Pending'>Pending Review
                </div>
                <div className='neno-text2'>3 hour ago</div>
                </div>
                
              </div>
              <div className="div-blur1">
                <div className='d-flex align-items-center'>
                    <div className='note-yellow1'></div>
                <div>
                 Industrial Complex - Kano
                </div>
                </div>
                <div className='d-flex align-items-center'>
                <div className='neno-Violations'>Violations Found
                </div>
                <div className='neno-text2'>5 hour ago</div>
                </div>
                
              </div>
            </div>
            <div className="dashbord-Enforcement-Actions shadow-lg">
              
                <p> <span>Enforcement Actions</span></p>
                
              <div className="div-blur">
                <p>
                  Sunset Hotel - Lagos    <br />
                  Penalty Issued
                </p>
               <p className="me-3">
                 Today <br /><span className='red'>₦500,000</span>
                </p>
              </div>
              <div className="div-blur">
                <p>
                  City Mall - Abuja    <br />
                  Re-inspection Required
                </p>
               <p className="me-3">
                 Yesterday 
                </p>
              </div>
              <div className="div-blur">
                <p>
                  Office Tower - Lagos        <br />
                  Notice Issued
                </p>
               <p className="me-3">
                 2 days ago 
                </p>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Dashboard;
