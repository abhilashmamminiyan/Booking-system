"use client";
import React from "react";
import { PropertyService } from "@/app/services/property-service";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/app/store/store";
import { deletePropertyAsync, selectPropertyById } from "@/app/store/propertySlice";

export default function AdminPropCard({ propertyId }:{propertyId:number}) {
  const dispatch = useDispatch<AppDispatch>();

  const property = useSelector((state: any) =>
    selectPropertyById(state, propertyId)
  );
  if (!property) return null;
  
  const [isediting, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: property.name,
    capacity: property.capacity,
    cost: property.cost,
  });

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveChanges = async () => {
    const updatedProperty = {
      name: formData.name,
      capacity: Number(formData.capacity),
      cost: Number(formData.cost),
    };

    try {
      const response = await PropertyService.updateProperty(
        property.id,
        updatedProperty
      );
      console.log("Update response:", response);
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating property:", error);
    }
  };

  const handleDelete = async (id: number) => {
  const confirmDelete = confirm("Are you sure you want to delete this item?");

  if (!confirmDelete) return;

  
  // await PropertyService.deleteProperty(id);
  dispatch(deletePropertyAsync(id));
};

  // console.log("AdminCard:", property);

  return (
      <tr>
        {isediting ? (
          <>
            <td>{property.id}</td>
            <td>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </td>
            <td>
              <input
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
              />
            </td>
            <td>
              <input
                type="text"
                name="cost"
                value={formData.cost}
                onChange={handleChange}
              />
            </td>
            <td>
              <button className="btn btn-success" onClick={saveChanges}>Save</button>
            </td>
          </>
        ) : (
          <>
            <td>{property.id}</td>
            <td>{property.name}</td>
            <td>{property.capacity}</td>
            <td>{property.cost}</td>
            <td>
              <button className="btn btn-danger" onClick={() => setIsEditing(true)}>Edit</button>
              <button className="btn btn-secondary ms-2" onClick={()=> handleDelete(property.id)}>Delete</button>
            </td>
          </>
        )}
      </tr>
  );
}
