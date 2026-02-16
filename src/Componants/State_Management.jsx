import React from "react";
// import { Link } from "react-router-dom";
import "../Componants/State_Management.css";
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";

function State_Management() {
  return (
    <>
      <Navbar_admin />

      <div className="d-flex">
        <Menu />
        <div className="State-Level-container">
          <div className="first-text">
            <p className="ms-3">State-Level Management & Performance</p>
          </div>

          <div className="d-flex">
            <div className="purple-color-div">
              <p>
                36 <br />
                <span>Total States</span>
              </p>
            </div>
            <div className="green-color-div">
              <p>
                36 <br />
                <span>Active States</span>
              </p>
            </div>
            <div className="yellow-color-div">
              <p>
                12,456 <br />
                <span>Total Properties</span>
              </p>
            </div>
            <div className="red-color-div">
              <p>
                71.6% <br />
                <span>National Compliance</span>
              </p>
            </div>
          </div>
          <div className="State-Performance">
            State Performance Comparison
            <div className="title">
              <p>
                State
                <br />
                Actions{" "}
              </p>
              <p className="me-5"> Properties </p>
              <p className="me-5 ms-0">Certified</p>
              <p className="me-5 ms-0"> Compliance% </p>
              <p> Revenue YTD </p>
              <p> Inspectors </p>
              <p> Violations </p>
              <p className="me-4"> Trend </p>
              <p> </p>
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
              <p className="me-5"> 12 </p>
              <p className="me-4">45</p>
              <p className="me-3 arrow-green"> ↑</p>
              <p className="fw-bold text-primary">View</p>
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
              <p className="me-5">8 </p>
              <p className="me-4">32</p>
              <p className="me-3 arrow-green"> ↑</p>
              <p className="fw-bold text-primary">View</p>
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
              <p className="me-5"> 6 </p>
              <p className="me-4">56</p>
              <p className="me-3 arrow-black">→</p>
              <p className="fw-bold text-primary">View</p>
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
              <p className="me-5"> 5 </p>
              <p className="me-4">48</p>
              <p className="me-3 arrow-red"> ↓</p>
              <p className="fw-bold text-primary">View</p>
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
              <p className="me-5"> 4 </p>
              <p className="me-4">38</p>
              <p className="me-3 arrow-green"> ↑</p>
              <p className="fw-bold text-primary">View</p>
            </div>
            <div className="sub-title">
              <p>Delta </p>
              <p className="ms-5 me-5">987</p>
              <p className=" ms-5">654</p>
              <div className="d-flex align-items-center ms-2">
                <div className="bar-gray">
                  <div className="status-gold2"></div>
                </div>{" "}
                66.3%
              </div>
              <p className="me-5">
                {" "}
                <span> ₦198M</span>{" "}
              </p>
              <p className="me-5"> 4 </p>
              <p className="me-4">29</p>
              <p className="me-3 arrow-black">→</p>
              <p className="fw-bold text-primary">View</p>
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <div className="Regional-Performance shadow">
              <p className='mb-3'>Regional-Performance</p>
              <div className="South-west">
                <div className="d-flex justify-content-between">
                  <div>South West</div>
                  <div>
                    <span>6 states</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between mt-1">
                  <div className='ms-2'>
                    <span>
                      Properties <br />
                      7,234
                    </span>
                  </div>
                  <div>
                    <span>
                      Compliance <br />
                      73.2%
                    </span>
                  </div>
                  <div className='me-5 pe-5'>
                    <span className='me-5'>
                     Revenue <br />
                      ₦1.2B
                    </span>
                  </div>
                </div>
              </div>
              <div className="South-west">
                <div className="d-flex justify-content-between">
                  <div>North Central</div>
                  <div>
                    <span>7 states</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between mt-1">
                  <div className='ms-2'>
                    <span>
                      Properties <br />
                      3,456
                    </span>
                  </div>
                  <div>
                    <span>
                      Compliance <br />
                      74.8%
                    </span>
                  </div>
                  <div className='me-5 pe-5'>
                    <span className='me-5'>
                     Revenue <br />
                     ₦680M
                    </span>
                  </div>
                </div>
              </div>
              <div className="South-west">
                <div className="d-flex justify-content-between">
                  <div>South South</div>
                  <div>
                    <span>6 states</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between mt-1">
                  <div className='ms-2'>
                    <span>
                      Properties <br />
                      7,234
                    </span>
                  </div>
                  <div>
                    <span>
                      Compliance <br />
                      68.4%
                    </span>
                  </div>
                  <div className='me-5 pe-5'>
                    <span className='me-5'>
                     Revenue <br />
                     ₦520M
                    </span>
                  </div>
                </div>
              </div>
              <div className="South-west">
                <div className="d-flex justify-content-between">
                  <div>North West</div>
                  <div>
                    <span>7 states</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between mt-1">
                  <div className='ms-2'>
                    <span>
                      Properties <br />
                      2,345
                    </span>
                  </div>
                  <div>
                    <span>
                      Compliance <br />
                      65.9%
                    </span>
                  </div>
                  <div className='me-5 pe-5'>
                    <span className='me-5'>
                     Revenue <br />
                     ₦450M
                    </span>
                  </div>
                </div>
              </div>
               <div className="South-west">
                <div className="d-flex justify-content-between">
                  <div>South East</div>
                  <div>
                    <span>5 states</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between mt-1">
                  <div className='ms-2'>
                    <span>
                      Properties <br />
                      1,876
                    </span>
                  </div>
                  <div>
                    <span>
                      Compliance <br />
                     69.1%
                    </span>
                  </div>
                  <div className='me-5 pe-5'>
                    <span className='me-5'>
                     Revenue <br />
                     ₦380M
                    </span>
                  </div>
                </div>
              </div>
              <div className="South-west">
                <div className="d-flex justify-content-between">
                  <div>North East</div>
                  <div>
                    <span>6 states</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between mt-1">
                  <div className='ms-2'>
                    <span>
                      Properties <br />
                      1,234
                    </span>
                  </div>
                  <div>
                    <span>
                      Compliance <br />
                     62.5%
                    </span>
                  </div>
                  <div className='me-5 pe-5'>
                    <span className='me-5'>
                     Revenue <br />
                     ₦245M
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="Regional-Performance1 shadow">
              <p className='mb-3'>Top Performing States</p>
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle1">1</div>
                  <div className="ms-3">
                    FCT Abuja<br />
                    78.2% compliance
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-2">
                    ₦520M
                  </div>
                </div>
              </div>
            </div>
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle2">2</div>
                  <div className="ms-3">
                   Lagos <br />
                    75.6% compliance
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-2">
                    ₦520M
                  </div>
                </div>
              </div>
            </div>
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle3">3</div>
                  <div className="ms-3">
                    Ogun <br />
                    72.8% compliance
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-2">
                    ₦520M
                  </div>
                </div>
              </div>
            </div>
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle4">4</div>
                  <div className="ms-3">
                    Edo <br />
                    71.2% compliance
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-2">
                    ₦520M
                  </div>
                </div>
              </div>
            </div>
            <div className="cards shadow">
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="circle5">5</div>
                  <div className="ms-3">
                    Kwara <br />
                    70.5% compliance
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="me-2">
                    ₦142M
                  </div>
                </div>
              </div>
            </div>

              
              
              
               
             
            </div>
          </div>
          <div className="State-Coordinators">
            State Coordinators
            <div className='d-flex justify-content-between'>
                <div className="Lagos-card">
                    <p>Lagos <br />
                    <span>Coordinator A. Johnson
                        <br />lagos@federalfire.gov.ng <br />
                        +234 801 234 5678</span></p>
                </div>
                 <div className="Lagos-card">
                    <p>FCT Abuja <br />
                    <span>Coordinator B. Ahmed
                        <br />abuja@federalfire.gov.ng <br />
                        +234 802 345 6789</span></p>
                </div>
                 <div className="Lagos-card">
                    <p>Rivers <br />
                    <span>Coordinator C. Williams
                        <br />rivers@federalfire.gov.ng <br />
                        +234 803 456 7890</span></p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default State_Management;
