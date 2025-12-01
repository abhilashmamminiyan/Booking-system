'use client'
import React, { useEffect, useState } from 'react'
import { PropertyService } from '../services/property-service';
import PropertyList from '../components/properties/PropertyList';

export default function Properties() {
const [properties, setProperties] = useState([]);

useEffect(()=>{
  const getProperties = async ()=>{
    const response = await PropertyService.getProperties();
    setProperties(response.data);
  };
  getProperties();
},[]);


  return (
    <div>
      <h1>Properties</h1>
      <div>
        <PropertyList propertyList={properties} />
      </div>
    </div>
  )
    
}
