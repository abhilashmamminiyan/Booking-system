'use client'
import { PropertyService } from "@/app/services/property-service";
import BookingForm from "@/app/components/booking/BookingForm";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function PropertyDetails() {
  const params = useParams();
  // console.log("params =", params);


  const propId = Number(params.propId);
  // console.log("propId =", propId);
    const [property, setProperty]= useState<any>(null)
    
    useEffect(()=>{
      const getProperty = async() =>{
        const res = await PropertyService.getPropertyById(propId);
        setProperty(res.data);
      }
      getProperty();
    },[propId]);
  if (isNaN(propId)) return <p>Invalid property ID</p>;


    if (!property) {
        return <p>Loading...</p>
    }
    return (
    <div className="row">
      <div className="col-12 col-md-6">
        <h4>{property.name}</h4>
        <p>Cost: {property.cost}</p>
        <p>Capacity: {property.capacity}</p>
      </div>
      <div className="col-12 col-md-6">
        <BookingForm propertyId={ propId } capacity={ property.capacity }/>
      </div> 
    </div>
  );
}
