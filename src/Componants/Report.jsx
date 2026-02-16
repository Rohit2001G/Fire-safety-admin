import React from "react";
// import { Link } from "react-router-dom";
import "../Componants/Report.css";
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";
import reports from "../Assets/reportsblue.svg";
import Downloagray from "../Assets/downloadgray.svg";
import Downloadwhite from "../Assets/dwonload-white.svg";
import greenerrow from "../Assets/arrorgreen.svg";
import clock from "../Assets/clockpurple.svg";
import File from "../Assets/file.svg";
import Date from "../Assets/mini-date.svg";

function Report() {
  return (
    <>
      <Navbar_admin />

      <div className="d-flex">
        <Menu />
        <div className="Report-container">
          <div className="Report-review">
            <p className="ms-3">Comprehensive Reporting</p>
            <div className="d-flex">
              <div className="Export-red">
                <img src={Downloadwhite} alt="" className="me-2" />
                Export PDF
              </div>
              <div className="Export-green">
                <img src={Downloadwhite} alt="" className="me-2" />
                Export Excel
              </div>
            </div>
          </div>
          <div className="d-flex">
            <div className="Comprehensive-card">
              <div>
                <img src={reports} alt="" />
              </div>
              <p className="mt-2 mb-0">
                Compliance Reports <br />
                <span>
                  State-level and national compliance statistics <br />{" "}
                  45 available
                </span>
              </p>
              <div className="Downloagray-div">
                <img src={Downloagray} alt="" />
              </div>
            </div>
            <div className="Comprehensive-card">
              <div>
                <img src={greenerrow} alt="" />
              </div>
              <p className="mt-2 mb-0">
                Revenue Reports <br />
                <span>
                  Financial analytics and revenue breakdown <br />
                  67 available
                </span>
              </p>
              <div className="Downloagray-div">
                <img src={Downloagray} alt="" />
              </div>
            </div>
            <div className="Comprehensive-card1">
              <div>
                <img src={clock} alt="" />
              </div>
              <p className="mt-2 mb-0">
                Inspector Performance <br />
                <span>
                  Inspector workload and quality metrics <br />
                  34 available
                </span>
              </p>
              <div className="Downloagray-div">
                <img src={Downloagray} alt="" />
              </div>
            </div>
          </div>
          <div className="Custom-Report">
            Generate Custom Report
            <form action="" className="mt-3">
              <div className="d-flex">
                <p className="ms-2">Report Type</p>
                <p className="right-text">Time Period</p>
              </div>
              <div className="d-flex">
                <select name="" id="">
                  <option value="Compliance Summary">Compliance Summary</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                </select>
                <select name="" id="">
                  <option value="Compliance Summary">Last 7 Days</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                </select>
              </div>
              <div className="d-flex">
                <p className="ms-2">Geographic Scope</p>
                <p className="right1-text">Format</p>
              </div>
              <div className="d-flex">
                <select name="" id="">
                  <option value="Compliance Summary">Compliance Summary</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                </select>
                <select name="" id="">
                  <option value="Compliance Summary">Last 7 Days</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                </select>
              </div>

              <div className="Report-blue">
                <img src={File} alt="" className="me-2" />
                Generate Report
              </div>
            </form>
          </div>
          <div className="National-container">
            National Dashboard - Key Performance Indicators
            <div className="d-flex">
              <div className="National-card">
                <p>
                  Total Properties Registered <br />
                  <span className="fs-5">12,456</span>
                  <br />
                  <span className="text-success">↑+234 this month</span>
                </p>
              </div>
              <div className="National-card">
                <p>
                  Active Certifications <br />
                  <span className="fs-5">8,923</span>
                  <br />
                  <span className="text-success">↑+156 this month</span>
                </p>
              </div>
              <div className="National-card">
                <p>
                  National Compliance Rate <br />
                  <span className="fs-5">71.6%</span>
                  <br />
                  <span className="text-success">↑+2.3% vs last month</span>
                </p>
              </div>
            </div>
            <div className="d-flex">
              <div className="National-card">
                <p>
                  Inspections Completed
                  <br />
                  <span className="fs-5">3,245</span>
                  <br />
                  <span>→This year</span>
                </p>
              </div>
              <div className="National-card">
                <p>
                  Total Revenue Generated <br />
                  <span className="fs-5">₦2.4B</span>
                  <br />
                  <span className="text-success">↑+15.2% YoY</span>
                </p>
              </div>
              <div className="National-card">
                <p>
                  Enforcement Actions <br />
                  <span className="fs-5">156</span>
                  <br />
                  <span>→Active cases</span>
                </p>
              </div>
            </div>
          </div>
          <div className="State-Performance">
            State Performance Comparison
            <div className="title">
              <p>State </p>
              <p className="me-5"> Total Properties </p>
              <p className="me-5 ms-0">Certified</p>
              <p className="me-5 ms-0"> Compliance% </p>
              <p> Revenue </p>
              <p> Inspections </p>
              <p> Violations </p>
              <p className="me-4"> Trend </p>
            </div>
            <div className="sub-title">
              <p>Lagos </p>
              <p className="ms-5 me-5"> 4,523 </p>
              <p className=" ms-5"> 3,421 </p>
              <div className="d-flex align-items-center">
                <div className="bar-gray">
                  <div className="status-green"></div>
                </div>{" "}
                75.6%
              </div>
              <p className="me-5">
                <span>₦850M</span>{" "}
              </p>
              <p className="me-5"> 1245 </p>
              <p className="me-4">45</p>
              <p className="me-5 arrow-green"> ↑</p>
            </div>
            <div className="sub-title">
              <p>FCT Abuja </p>
              <p className="ms-4 me-5"> 2,156 </p>
              <p className=" ms-5"> 1,687 </p>
              <div className="d-flex align-items-center">
                <div className="bar-gray">
                  <div className="status-green1"></div>
                </div>{" "}
                78.2%
              </div>
              <p className="me-5">
                {" "}
                <span>₦520M</span>{" "}
              </p>
              <p className="me-5"> 678 </p>
              <p className="me-4">32</p>
              <p className="me-5 arrow-green"> ↑</p>
            </div>
            <div className="sub-title">
              <p>Rivers </p>
              <p className="ms-5 me-5"> 1,834 </p>
              <p className=" ms-5"> 1,245 </p>
              <div className="d-flex align-items-center">
                <div className="bar-gray">
                  <div className="status-gold"></div>
                </div>{" "}
                67.9%
              </div>
              <p className="me-5">
                <span>₦380M</span>{" "}
              </p>
              <p className="me-5"> 534 </p>
              <p className="me-4">56</p>
              <p className="me-5 arrow-black">→</p>
            </div>
            <div className="sub-title">
              <p>Kano </p>
              <p className="ms-5 me-5">1,678</p>
              <p className=" ms-5">1,123 </p>
              <div className="d-flex align-items-center ms-2">
                <div className="bar-gray">
                  <div className="status-gold1"></div>
                </div>{" "}
                66.9%
              </div>
              <p className="me-5">
                {" "}
                <span>₦325M</span>{" "}
              </p>
              <p className="me-5"> 456 </p>
              <p className="me-4">48</p>
              <p className="me-5 arrow-red"> ↓</p>
            </div>
            <div className="sub-title">
              <p>Oyo </p>
              <p className="ms-5 me-5">1,265</p>
              <p className=" ms-5">847</p>
              <div className="d-flex align-items-center ms-2">
                <div className="bar-gray">
                  <div className="status-gold2"></div>
                </div>{" "}
                67%
              </div>
              <p className="me-5">
                {" "}
                <span>₦245M</span>{" "}
              </p>
              <p className="me-5"> 389 </p>
              <p className="me-4">38</p>
              <p className="me-5 arrow-green"> ↑</p>
            </div>
          </div>
          <div className="Automated-Scheduled">
            Automated Scheduled Reports
            <div className="Weekly-card">
              <div className="d-flex">
                <img src={Date} height="20" alt="" className="me-1" />{" "}
                <div className="mt-1">Weekly Compliance Summary</div>
                <div className="green-active">active</div>
              </div>
              <div className="d-flex justify-content-between mt-2">
                <div className="ms-4">
                  <span>
                    Schedule: Every Monday, 9:00 AM <br />
                    Recipients: Controller General, Deputy CG Operations
                  </span>
                </div>
                <div className="Configure-blue">Configure</div>
              </div>
            </div>
             <div className="Weekly-card">
              <div className="d-flex">
                <img src={Date} height="20" alt="" className="me-1" />{" "}
                <div className="mt-1">Monthly Revenue Report</div>
                <div className="green-active">active</div>
              </div>
              <div className="d-flex justify-content-between mt-2">
                <div className="ms-4">
                  <span>
                    Schedule: 1st of each month <br />
                    Recipients: Ministry of Interior, CFO
                  </span>
                </div>
                <div className="Configure-blue">Configure</div>
              </div>
            </div>
            <div className="Weekly-card">
              <div className="d-flex">
                <img src={Date} height="20" alt="" className="me-1" />{" "}
                <div className="mt-1">Quarterly Performance Review</div>
                <div className="green-active">active</div>
              </div>
              <div className="d-flex justify-content-between mt-2">
                <div className="ms-4">
                  <span>
                    Schedule: End of each quarter <br />
                   Recipients: National Assembly Committee
                  </span>
                </div>
                <div className="Configure-blue">Configure</div>
              </div>
            </div>
            <div className="Weekly-card">
              <div className="d-flex">
                <img src={Date} height="20" alt="" className="me-1" />{" "}
                <div className="mt-1">Annual National Fire Safety Report</div>
                <div className="gray-pending">pending</div>
              </div>
              <div className="d-flex justify-content-between mt-2">
                <div className="ms-4">
                  <span>
                   Schedule: December 31st <br />
                   Recipients: President's Office, Ministry
                  </span>
                </div>
                <div className="Configure-blue">Configure</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Report;
