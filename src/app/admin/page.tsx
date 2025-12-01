'use client';
import React from "react";
import AdminPropList from "../components/admin/AdminPropList";

export default function Admin() {
  return (
    <div>
      <div className="row">
        <div className="col-2 ps-4">
          <h3>Admin</h3>
          <ul className="nav flex-column nav-pills" id="myTab" role="tablist">
            <li className="nav-item" role="presentation">
              <button
                className="nav-link active"
                id="property-tab"
                data-bs-toggle="tab"
                data-bs-target="#property"
                type="button"
                role="tab"
              >
                Properties
              </button>
            </li>

            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="booking-tab"
                data-bs-toggle="tab"
                data-bs-target="#booking"
                type="button"
                role="tab"
              >
                Bookings
              </button>
            </li>

            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="user-tab"
                data-bs-toggle="tab"
                data-bs-target="#user"
                type="button"
                role="tab"
              >
                Users
              </button>
            </li>
          </ul>
        </div>
        <div className="col-10 container">
          <div className="tab-content mt-3" id="myTabContent">
            <div
              className="tab-pane fade show active"
              id="property"
              role="tabpanel"
            >
              <AdminPropList />
            </div>
            <div className="tab-pane fade" id="booking" role="tabpanel">
              booking info here...
            </div>
            <div className="tab-pane fade" id="user" role="tabpanel">
              user form here...
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
