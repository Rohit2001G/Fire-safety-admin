import React from "react";
import "../Componants/Certificate.css";
import Navbar_admin from "./Navbar_admin";
import Menu from "./Menu";
import Approve from '../Assets/mini-approve.svg'
import Floor from '../Assets/floor.svg'
import Cross from '../Assets/mini-close.svg'
import Eye from '../Assets/Eye.svg'
import Download from '../Assets/mini-download.svg'
import White_approve from '../Assets/white-approval.svg'
import White_cross from '../Assets/white-cross.svg'






function Certificate() {
  return (
    <>
      <Navbar_admin />
      <div className="d-flex">
        <Menu />
        <div className="certificate-container">
          <div className="application-review">
            <p className="ms-3">Certificate Application Review</p>
            <div>
              <select name="" id="">
                <option selected>All Applications</option>
                <option value="1">Example</option>
              </select>
              <select name="" id="">
                <option selected>All Applications</option>
                <option value="1">Example</option>
              </select>
            </div>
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
            <div className="green-color-div">
              <p>
                23 <br />
                <span>Approved Today</span>
              </p>
            </div>
            <div className="red-color-div">
              <p>
                12 <br />
                <span>Requires Action</span>
              </p>
            </div>
          </div>
          <div className="Application-Queue">
            <p className="Application-Queue-text">Application Queue</p>
            <div className="Skyline-card">
              <div className="d-flex">
                <p className="skyline-text">Skyline Hotel & Suites</p>
                <div className="yellow-pending">Pending Review</div>
                <div className="red-High">High Priority</div>
              </div>
              Application ID: APP-2024-002345
              <div className="d-flex mt-3 justify-content-between">
                <p>
                  Property Type:
                  <br />
                  Hotel
                </p>
                <p>
                  Location:
                  <br />
                  Victoria Island, Lagos
                </p>
                <p className='me-5 pe-5'>Submitted: <br />
                    Dec 3, 2024</p>
                    <p  className='me-5 pe-5'>Owner: <br />
                    Skyline Hospitality Ltd</p>
              </div>
              <div className="document-status">
                <span>Document Validation Status</span>
                <div className='d-flex'>
                    <p><img src={Approve} alt="" className="me-1" />Building Approval</p>
                    <p className='right-text'><img src={Approve} alt="" className="me-1" />C of O</p>
                </div>
                <div className='d-flex'>
                    <p><img src={Floor} alt="" className="me-1" />Floor Plans</p>
                    <p className='right-text1'><img src={Cross} alt="" className="me-1" />Fire System Certificate</p>
                </div>
              </div>
              <div className="Self-Assessment">
                Self-Assessment Compliance
                <div className='d-flex'>
                <div className="white-status2">
                    <div className="blue-status2"></div>
                    </div>75% Complete
                </div>
                 18 of 24 checklist items declared
              </div>
              <div className='d-flex'>
                <div className="Review-blue"><img src={Eye} alt="" className='ms-1' /> Review Application</div>
                 <div className="Approve-green"><img src={White_approve} alt="" className='ms-1' /> Approve</div>
                  <div className="Reject-red"><img src={White_cross} alt="" className='ms-1' /> Reject</div>
                   <div className="Documents-gray"><img src={Download} alt="" className='ms-1' /> Documents</div>
              </div>
              
              
            </div>
            <div className="Skyline-card">
              <div className="d-flex">
                <p className="skyline-text">Mega Plaza Shopping Complex</p>
                <div className="purple-Document">Document Validation</div>
                <div className="yellow-Medium">Medium</div>
              </div>
              Application ID: APP-2024-002346
              <div className="d-flex mt-3 justify-content-between">
                <p>
                  Property Type:
                  <br />
                  Shopping Mall
                </p>
                <p>
                  Location:
                  <br />
                 Wuse, Abuja
                </p>
                <p className='me-5 pe-5'>Submitted: <br />
                    Dec 3, 2024</p>
                    <p  className='me-5 pe-5'>Owner: <br />
                    Mega Properties Inc</p>
              </div>
              <div className="document-status">
                <span>Document Validation Status</span>
                <div className='d-flex'>
                    <p><img src={Approve} alt="" className="me-1" />Building Approval</p>
                    <p className='right-text'><img src={Approve} alt="" className="me-1" />C of O</p>
                </div>
                <div className='d-flex'>
                    <p><img src={Floor} alt="" className="me-1" />Floor Plans</p>
                    <p className='right-text1'><img src={Cross} alt="" className="me-1" />Fire System Certificate</p>
                </div>
              </div>
              <div className="Self-Assessment">
                Self-Assessment Compliance
                <div className='d-flex'>
                <div className="white-status2">
                    <div className="blue-status2"></div>
                    </div>75% Complete
                </div>
                 18 of 24 checklist items declared
              </div>
              <div className='d-flex'>
                <div className="Review-blue"><img src={Eye} alt="" className='ms-1' /> Review Application</div>
                 <div className="Approve-green"><img src={White_approve} alt="" className='ms-1' /> Approve</div>
                  <div className="Reject-red"><img src={White_cross} alt="" className='ms-1' /> Reject</div>
                   <div className="Documents-gray"><img src={Download} alt="" className='ms-1' /> Documents</div>
              </div>
              
              
            </div>
             <div className="Skyline-card">
              <div className="d-flex">
                <p className="skyline-text">Green Valley Residential Estate</p>
                <div className="yellow-pending">Pending Review</div>
                <div className="gray-Low">Low</div>
              </div>
              Application ID: APP-2024-002347
              <div className="d-flex mt-3 justify-content-between">
                <p>
                  Property Type:
                  <br />
                  Residential
                </p>
                <p>
                  Location:
                  <br />
                 Lekki, Lagos
                </p>
                <p className='me-5 pe-5'>Submitted: <br />
                    Dec 2, 2024</p>
                    <p  className='me-5 pe-5'>Owner: <br />
                    Green Valley Developers</p>
              </div>
              <div className="document-status">
                <span>Document Validation Status</span>
                <div className='d-flex'>
                    <p><img src={Approve} alt="" className="me-1" />Building Approval</p>
                    <p className='right-text'><img src={Approve} alt="" className="me-1" />C of O</p>
                </div>
                <div className='d-flex'>
                    <p><img src={Floor} alt="" className="me-1" />Floor Plans</p>
                    <p className='right-text1'><img src={Cross} alt="" className="me-1" />Fire System Certificate</p>
                </div>
              </div>
              <div className="Self-Assessment">
                Self-Assessment Compliance
                <div className='d-flex'>
                <div className="white-status2">
                    <div className="blue-status2"></div>
                    </div>75% Complete
                </div>
                 18 of 24 checklist items declared
              </div>
              <div className='d-flex'>
                <div className="Review-blue"><img src={Eye} alt="" className='ms-1' /> Review Application</div>
                 <div className="Approve-green"><img src={White_approve} alt="" className='ms-1' /> Approve</div>
                  <div className="Reject-red"><img src={White_cross} alt="" className='ms-1' /> Reject</div>
                   <div className="Documents-gray"><img src={Download} alt="" className='ms-1' /> Documents</div>
              </div>
              
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Certificate;
