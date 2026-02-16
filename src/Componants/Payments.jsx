import React from "react";
// import { Link } from "react-router-dom";
import "../Componants/Payments.css";
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";
import Arrowgreen from "../Assets/arrow-green.svg";
import Downloadwhite from "../Assets/dwonload-white.svg";
import greencheck from "../Assets/green-check.svg";
// import clock from "../Assets/clock.svg";


function Payments() {
  return (
    <>
      <Navbar_admin />

      <div className="d-flex">
        <Menu />
        <div className="Payments-container">
          <div className="Payments-review">
            <p className="ms-3">Payments & Finance Dashboard</p>
            <div className="Export-green"><img src={Downloadwhite} alt="" className='me-2' />Export Report</div>
          </div>
          <div className="d-flex">
            <div className="blue-color-div">
              
                <span>Total Revenue (2024)</span>
                <p>₦2.4B <br />
                <span className='text-success'><img src={Arrowgreen} alt="" />+15.2%</span>
              </p>
            </div>
            <div className="green-color-div">
              
                <span>Government Share</span>
                <p>₦1.44B <br />
                <span className='text-success'><img src={Arrowgreen} alt="" />60%</span>
              </p>
            </div>
            <div className="purple-color-div">
              
                <span>HF Fire Share</span>
                <p>₦960M <br />
                <span className='text-success'><img src={Arrowgreen} alt="" />40%</span>
              </p>
            </div>
            <div className="red-color-div">
              
                <span>This Month</span>
                <p>₦185M<br />
                <span className='text-success'><img src={Arrowgreen} alt="" />+8.3%</span>
              </p>
            </div>
          </div>
          <div className='d-flex justify-content-between'>
          <div className="Revenue-container">
            Revenue by Source
            <div className='mt-3'>
            <span >New Certifications</span>
            </div>
            <div className="status-gray"><div className="status-blue"></div></div>
            <div className='mt-2'>
            <span >Renewals</span>
            </div>
            <div className="status-gray"><div className="status-green"></div></div>
            <div className='mt-2'>
            <span >Re-inspections</span>
            </div>
            <div className="status-gray"><div className="status-gold"></div></div>
            <div className='mt-2'>
            <span >Penalties</span>
            </div>
            <div className="status-gray"><div className="status-red"></div></div>
          </div>
          <div className="Revenue-container1">
           Revenue by State (Top 5)
           <div className='d-flex justify-content-between'>
            <div className='mt-3'>
            <span >Lagos</span>
            </div>
            <div className='mt-3'><span>₦850M</span></div>
            </div>
            <div className="status-gray"><div className="status-green1"></div></div>
           <div className='d-flex justify-content-between'>
            <div className='mt-2'>
            <span >FCT Abuja</span>
            </div>
            <div className='mt-2'><span>₦520M</span></div>
            </div>
            <div className="status-gray"><div className="status-green2"></div></div>
            <div className='d-flex justify-content-between'>
            <div className='mt-2'>
            <span >Rivers</span>
            </div>
            <div className='mt-2'><span>₦380M</span></div>
            </div>
            <div className="status-gray"><div className="status-green3"></div></div>
            <div className='d-flex justify-content-between'>
            <div className='mt-2'>
            <span >Kano</span>
            </div>
            <div className='mt-2'><span>₦325M</span></div>
            </div>
            <div className="status-gray"><div className="status-green4"></div></div>
           <div className='d-flex justify-content-between'>
            <div className='mt-2'>
            <span >Oyo</span>
            </div>
            <div className='mt-2'><span>₦245M</span></div>
            </div>
            <div className="status-gray"><div className="status-green5"></div></div>
          </div>
          </div>
          <div className="Payment-gateway">
            Payment Gateway Status
            <div className='d-flex justify-content-between'>
                <div className="Remita-Gateway">
                    <div className='d-flex justify-content-between'>
                        <div>Remita Gateway</div>
                        <div className="Active-green">Active</div>
                    </div>
                    <div><span className='fs-5 text-success'>₦1.8B</span></div>
                    <span>Total Processed</span>
                </div>
                <div className="Success-Rate">
                    <div className='d-flex justify-content-between'>
                        <div>Success Rate</div>
                        <img src={greencheck} alt="" />
                    </div>
                    <div><span className='fs-5 text-primary'>98.5%</span></div>
                    <span>Last 30 Days</span>
                </div>
                <div className="Avg-Settlement">
                    <div className='d-flex justify-content-between'>
                        <div>Avg. Settlement Time</div>
                        ⏱
                    </div>
                    <div><span className='pink'>24hrs</span></div>
                    <span>Auto-Split Active</span>
                </div>
            </div>
            <div className="Auto-Revenue">
                   <p className='p-0 mb-2 mt-2 text-primary'> Auto Revenue Splitting </p>
                    <span>
          All payments are automatically split at source: 60% to Federal Government / FFS, 40% to HF Fire LLC
          </span>
          <div className='d-flex justify-content-between'>
            <div className="Government-Account">
              <p>
              Government Account <br />
              CBN Account ****2345 <br />
              <span>₦1.44B</span>
              </p>
              </div>
              <div className="Partner-Account">
              <p>
              Partner-Account <br />
              HF Fire ****6789<br />
              <span>₦960M</span>
              </p>
              </div>
          </div>
                    
                </div>
          </div>
          <div className="Recent-Transactions">
            Recent Transactions
            <div className="title">
                <p>Transaction ID </p>
                <p> Property</p>
                <p>Type</p>
                <p>  Amount  </p>
                <p> Gov Share </p>
                <p>    Partner Share  </p>
                <p>  Status  </p>
                <p className='me-4'>  Date  </p>
</div>
            <div className="sub-title">
                <p>TXN-2024-123456        </p>
                <p className='me-2'>  Grand Plaza Hotel     </p>
                <p className=' me-4'>       New Certification  </p>
                <p className='me-5'>         ₦200,000   </p>
                <p className='text-success me-5'>            ₦120,000      </p>

                <p className='text-primary me-5'>          ₦80,000      </p>


                <p><div className="settled-green me-4">settled</div></p>
                <p> Dec 4, 2024</p>
            </div>
            <div className="sub-title">
                <p>TXN-2024-123457      </p>
                <p className='me-2'>    Tech Park Office         </p>
                <p className=' me-4'>        Inspection Fee     </p>
                <p className='me-5 ms-2'>           ₦180,000    </p>
                <p className='text-success me-5'>             ₦108,000           </p>

                <p className='text-primary me-5'>             ₦72,000      </p>


                <p><div className="settled-green me-4">settled</div></p>
                <p> Dec 4, 2024</p>
            </div>
            <div className="sub-title">
                <p>TXN-2024-123458      </p>
                <p className='me-2'>    Shopping Mall            </p>
                <p className=' me-4 ms-2'>        Renewal     </p>
                <p className='me-5 ms-3'>          ₦150,000   </p>
                <p className='text-success me-5'>             ₦90,000       </p>

                <p className='text-primary me-5'>           ₦60,000        </p>


                <p><div className="Pending-yellow me-3">pending</div></p>
                <p> Dec 4, 2024</p>
            </div>
          </div>
          <div className="Reconciliation-Engine">
            Reconciliation Engine
            <div className='d-flex justify-content-between'>
              <div className="Last-Reconciliation">
                Last Reconciliation 
                <div className='d-flex justify-content-between'>
                  <p className='mb-1 ms-1 mt-3'>Date</p>
                  <p className='mb-1 ms-1 mt-3'>  Dec 3, 2024</p>
                  </div> 
                  <div className='d-flex justify-content-between'>
                  <p  className='m-1'>Total Transactions:  </p>
                  <p  className='m-1'>  1,247</p>
                  </div> 
                  <div className='d-flex justify-content-between'>
                  <p  className='m-1'>Amount Reconciled:  </p>
                  <p  className='m-1 text-success'> ₦185M</p>
                  </div> 
                  <div className='d-flex justify-content-between'>
                  <p  className='m-1'>Discrepancies</p>
                  <p  className='m-1 text-success'>  0</p>
                  </div>          
                </div> 
                <div className="Next-Reconciliation">
                Next Reconciliation
                <div className='d-flex justify-content-between'>
                  <p className='mb-1 ms-1 mt-3'>Scheduled</p>
                  <p className='mb-1 ms-1 mt-3'>  Dec 10, 2024</p>
                  </div> 
                  <div className='d-flex justify-content-between'>
                  <p  className='m-1'>Pending Transactions:  </p>
                  <p  className='m-1'>  234</p>
                  </div> 
                  <div className='d-flex justify-content-between'>
                  <p  className='m-1'>Pending Amount:       </p>
                  <p  className='m-1'> ₦42.5M</p>
                  </div>
                  <div className="Run-blue">
                    Run Reconciliation Now
                  </div>
                      
                </div> 
                          
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Payments;
