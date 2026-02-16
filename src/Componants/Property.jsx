import React from "react";
// import { Link } from "react-router-dom";
import "../Componants/Property.css";
import NavbarAdmin from "./NavbarAdmin";
import Menu from "./Menu";
// import Arrowgreen from "../Assets/arrow-green.svg";
import Downloadwhite from "../Assets/dwonload-white.svg";
// import greencheck from "../Assets/green-check.svg";
// import clock from "../Assets/clock.svg";

function Property() {
  return (
    <>
      <NavbarAdmin />

      <div className="d-flex">
        <Menu />
        <div className="Property-container">
          <div className="Property-review">
            <p className="ms-3">National Property Database</p>
            <div className="Export-green">
              <img src={Downloadwhite} alt="" className="me-2" />
              Export Database
            </div>
          </div>
          <div className="Search-input-container">
            <input
              type="text"
              placeholder="           Search by property name , ID, or owner...."
              className="text-center"
            />
            <select name="" id="">
              <option value="All States">All States</option>
            </select>
            <select name="" id="">
              <option value="All Property Types">All Property Types</option>
            </select>
          </div>
          <div className="d-flex">
            <div className="blue-color-div">
              <p>
                12,456 <br />
                <span>Total Properties</span>
              </p>
            </div>
            <div className="green-color-div">
              <p>
                8,923 <br />
                <span>Certified</span>
              </p>
            </div>
            <div className="yellow-color-div">
              <p>
                387 <br />
                <span>Pending</span>
              </p>
            </div>
            <div className="red-color-div">
              <p>
                2,146 <br />
                <span>Expired</span>
              </p>
            </div>
            <div className="orange-color-div">
              <p>
                1,000 <br />
                <span>Non-Compliant</span>
              </p>
            </div>
          </div>
          <div className="Registered-Properties">
            All Registered Properties
            <div className="title">
              <p>Property ID </p>
              <p> Name </p>
              <p>Type</p>
              <p> Location </p>
              <p> Owner </p>
              <p> Certificate Status </p>
              <p> Expiry Date </p>
              <p className="me-4"> Actions </p>
            </div>
            <div className="sub-title">
              <p>PROP-2024-001234 </p>
              <p className=""> Plaza Hotel Lagos </p>
              <p className=""> Hotel </p>
              <p className="ms-2"> Victoria Island, Lagos </p>
              <p className="me-3"> Plaza Hospitality Ltd </p>
              <p>
                <div className="Certified-green me-5">Certified</div>
              </p>
              <p className="me-5"> Dec 15, 2025 </p>
              <p className="text-primary me-4"> View</p>
            </div>
            <div className="sub-title">
              <p>PROP-2024-001567 </p>
              <p className=""> Meridian Shopping Mall </p>
              <p className="me-3"> Commercial </p>
              <p className="ms-4 me-4">  Wuse, Abuja     </p>
              <p className="me-4">  Meridian Properties </p>
              <p>
                <div className="Certified-green me-4">Certified</div>
              </p>
              <p className="me-5 ms-5">   Jan 20, 2026  </p>
              <p className="text-primary me-4"> View</p>
            </div>
            <div className="sub-title">
              <p>PROP-2024-001890  </p>
              <p className="me-3">  Tech Park Office Complex   </p>
              <p className="me-4"> Office </p>
              <p className="ms-5 me-4"> Ikeja, Lagos      </p>
              <p className=" me-4 ms-4">   Tech Park Inc   </p>
              <p>
                <div className="Pending-yellow me-5 ms-4">Pending</div>
              </p>
              <p className="me-5 ms-5">   Jan 20, 2026  </p>
              <p className="text-primary me-4"> View</p>
            </div>
             <div className="sub-title">
              <p>PROP-2023-005432   </p>
              <p className="me-3 ms-5">  Sunset Hotel     </p>
              <p className="me-4 ms-2">  Hotel     </p>
              <p className="ms-5 me-4"> Ikeja, Lagos      </p>
              <p className=" me-4 ms-4">      Sunset Group     </p>
              <p>
                <div className="Expired-red me-5 ms-4">Expired</div>
              </p>
              <p className="me-5 ms-5">    Oct 10, 2024      </p>
              <p className="text-primary me-4"> View</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Property;
