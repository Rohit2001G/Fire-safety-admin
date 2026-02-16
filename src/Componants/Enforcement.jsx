import React from "react";
import { Link } from "react-router-dom";
import "../Componants/Enforcement.css";
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";
import BlueEyes from "../Assets/blue-eyes.svg";
import Exclimination from "../Assets/exclimination.svg";
import Refresh from "../Assets/refresh.svg";

function Enforcement() {
  return (
    <>
      <Navbar_admin />

      <div className="d-flex">
        <Menu />
        <div className="Enforcement-container">
          <div className="Enforcement-review">
            <p className="ms-3">Enforcement & Compliance Module</p>
            <div className="Notice-red">Issue New Notice</div>
          </div>
          <div className="d-flex">
            <div className="red-color-div">
              <p>
                156 <br />
                <span>Active Violations</span>
              </p>
            </div>
            <div className="gold-color-div">
              <p>
                89 <br />
                <span>Pending Penalties</span>
              </p>
            </div>
            <div className="yellow-color-div">
              <p>
                34 <br />
                <span>Re-inspections</span>
              </p>
            </div>
            <div className="green-color-div">
              <p>
                67 <br />
                <span>Resolved This Month</span>
              </p>
            </div>
          </div>
          <div className="Violation-Breakdown">
            Violation Breakdown by Category
            <div className="d-flex justify-content-between">
              <div className="fire-detaction">
                <div className="d-flex align-items-center">
                  <div className="red-dot"></div>Fire Detection System
                </div>
                <div>45</div>
              </div>

              <div className="fire-detaction">
                <div className="d-flex align-items-center">
                  <div className="red-dot"></div>Fire Suppression System
                </div>
                <div>38</div>
              </div>
            </div>
            <div className="d-flex justify-content-between">
              <div className="fire-detaction">
                <div className="d-flex align-items-center">
                  <div className="yellow-dot"></div>Emergency Evacuation
                </div>
                <div>32</div>
              </div>

              <div className="fire-detaction">
                <div className="d-flex align-items-center">
                  <div className="yellow-dot"></div>Fire Safety Equipment
                </div>
                <div>24</div>
              </div>
            </div>
            <div className="fire-detaction">
              <div className="d-flex align-items-center">
                <div className="black-dot"></div>Documentation/Signage
              </div>
              <div>17</div>
            </div>
          </div>
          <div className="Active-Enforcement">
            Active Enforcement Cases
            <div className="Sunset-Hotel-card">
                <div className='d-flex'>
                Sunset Hotel
                <div className="Critical-red">Critical</div>
                 <div className="Pending-red">Pending Payment</div>
                </div>
                <p><span>Ikoyi, Lagos</span></p>
                <div className='d-flex'>
                <div><span>Violation:</span> <br />
                Missing Fire Alarm System
                <div className="view-blue"><img src={BlueEyes} alt="" className='me-1' />View Details </div></div>
                <div><span>Penalty:</span> <br />
               <span className='text-danger'>₦500,000</span> 
                <div className="Send-red"><img src={Exclimination} alt="" className='me-1' />Send Warning  </div></div>
                <div><span>Deadline::</span> <br />
                <span>Dec 10, 2024</span>
                <div className="Refresh-purpule"><img src={Refresh} alt="" className='me-1' /> Re-inspect </div></div>
                </div>

            </div>
            <div className="Sunset-Hotel-card">
                <div className='d-flex'>
                City Mall
                <div className="High-yellow">High</div>
                 <div className="Correction-yellow">Under Correction</div>
                </div>
                <p><span>Wuse, Abuja</span></p>
                <div className='d-flex'>
                <div><span>Violation:</span> <br />
                Non-functional Sprinkler System
                <div className="view-blue"><img src={BlueEyes} alt="" className='me-1' />View Details </div></div>
                <div><span>Penalty:</span> <br />
               <span className='text-danger'>₦300,000</span> 
                <div className="Send-red"><img src={Exclimination} alt="" className='me-1' />Send Warning  </div></div>
                <div><span>Deadline::</span> <br />
                <span>Dec 12, 2024</span>
                <div className="Refresh-purpule"><img src={Refresh} alt="" className='me-1' /> Re-inspect </div></div>
                </div>

            </div>
             <div className="Sunset-Hotel-card">
                <div className='d-flex'>
                Office Tower Plaza
                <div className="High-yellow">High</div>
                 <div className="Issued-blue"> Notice Issued</div>
                </div>
                <p><span>Victoria Island, Lagos</span></p>
                <div className='d-flex'>
                <div><span>Violation:</span> <br />
                Blocked Emergency Exits
                <div className="view-blue"><img src={BlueEyes} alt="" className='me-1' />View Details </div></div>
                <div><span>Penalty:</span> <br />
               <span className='text-danger'>₦250,000</span> 
                <div className="Send-red"><img src={Exclimination} alt="" className='me-1' />Send Warning  </div></div>
                <div><span>Deadline::</span> <br />
                <span>Dec 8, 2024</span>
                <div className="Refresh-purpule"><img src={Refresh} alt="" className='me-1' /> Re-inspect </div></div>
                </div>

            </div>
            <div className="Sunset-Hotel-card">
                <div className='d-flex'>
                Industrial Complex
                <div className="High-yellow">Medium</div>
                 <div className="inspection-purple"> Re-inspection</div>
                </div>
                <p><span> Kano </span></p>
                <div className='d-flex'>
                <div><span>Violation:</span> <br />
               Expired Fire Extinguishers
                <div className="view-blue"><img src={BlueEyes} alt="" className='me-1' />View Details </div></div>
                <div><span>Penalty:</span> <br />
               <span className='text-danger'>₦150,000</span> 
                <div className="Send-red"><img src={Exclimination} alt="" className='me-1' />Send Warning  </div></div>
                <div><span>Deadline::</span> <br />
                <span>Dec 15, 2024</span>
                <div className="Refresh-purpule"><img src={Refresh} alt="" className='me-1' /> Re-inspect </div></div>
                </div>

            </div>
          </div>
          <div className="Penalty-container">
            
            Penalty & Fine System
            <div className='d-flex'>
                <div className="total-red">
                    <p>Total Penalties Issued <br />
                    <div className="span-red">
                        ₦45.2M</div> 
                        This Month</p>
                </div>
                <div className="Penalties-green">
                    <p>Penalties Collected <br />
                    <div className="span-green">
                        ₦28.7M</div> 
                        63.5% Collection Rate</p>
                </div>
                <div className="Outstanding-gold">
                    <p>Outstanding <br />
                    <div className="span-gold">
                        ₦16.5M</div> 
                        89 Properties</p>
                </div>
            </div>
    
            <div className="title">
                <p>Property</p>
                <p> Violation</p>
                <p className=''>Penalty Amount</p>
                <p className='pe-4'>  Status  </p>
                <p className='pe-5 me-5'>Actions</p>
            </div>
            <div className="sub-title">
                <p>Sunset Hotel     </p>
                <p>Missing Fire Alarm   </p>
                <p className='pe-5'>     ₦500,000  </p>
                <p className='pe-5'><div className="Pending-red">Pending</div></p>
                <Link to='/Enforcement' className='pe-5 me-5'><p>View</p></Link>
            </div>
            <div className="sub-title">
                <p>City Mall       </p>
                <p className='ms-4'>Sprinkler System </p>
                <p className='pe-5'> ₦300,000     </p>
                <p className='pe-5'><div className="Partial-yellow">Partial</div></p>
                <Link to='/Enforcement' className='pe-5 me-5'><p>View</p></Link>
            </div>
            <div className="sub-title">
                <p>Office Tower         </p>
                <p> Blocked Exits   </p>
                <p className='pe-5 ms-3'>   ₦250,000     </p>
                <p className='pe-5'><div className="Paid-green">Paid</div></p>
                <Link to='/Enforcement' className='pe-5 me-5'><p>View</p></Link>
            </div>
            
           
            
          
          </div>
        </div>
      </div>
    </>
  );
}

export default Enforcement;
