"use client";
import React, { useState,useEffect } from "react";
import { PropertyService } from "@/app/services/property-service";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/app/store/store";
import { createProperty } from "@/app/store/propertySlice";

export default function CreatePropertyModal() {
  const dispatch = useDispatch<AppDispatch>();

  const [form, setForm] = useState({
    name: "",
    cost: "",
    capacity: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
  import("bootstrap").then(({ Modal }) => {
    const modalEl = document.getElementById("createPropertyModal");
    if (modalEl) new Modal(modalEl);
  });
}, []);



  const closeModal = async () => {
  const modalEl = document.getElementById("createPropertyModal");
  if (!modalEl) return;

  const { Modal } = await import("bootstrap");

  let modal = Modal.getInstance(modalEl);
  if (!modal) modal = new Modal(modalEl);

  modal.hide();
};


  const handleSubmit = async () => {
    const newProperty = {
      name: form.name,
      cost: Number(form.cost),
      capacity: Number(form.capacity),
    };
    
    const response = await PropertyService.createProperty(newProperty);
    const created = await response.json();

    console.log("property Created:", created.data);

    dispatch(createProperty(created.data));

   await closeModal();
  };

  return (
    <div
      className="modal fade"
      id="createPropertyModal"
      tabIndex={-1}
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Create Property</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <label className="form-label">Name</label>
            <input
              className="form-control"
              name="name"
              onChange={handleChange}
            />

            <label className="form-label mt-2">Cost</label>
            <input
              className="form-control"
              name="cost"
              type="number"
              onChange={handleChange}
            />

            <label className="form-label mt-2">Capacity</label>
            <input
              className="form-control"
              name="capacity"
              type="number"
              onChange={handleChange}
            />
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" data-bs-dismiss="modal">
              Cancel
            </button>
            <button className="btn btn-success" onClick={handleSubmit}>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
