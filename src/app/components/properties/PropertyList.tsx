"use client";

import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { PropertyService } from '../../services/property-service';
import PropertyCard from './PropertyCard';

export default function PropertyList({propertyList}: any) {
    const { date, persons, searchText } = useSelector((state:RootState)=> state.search);
    const [ properties, setProperties ] = useState(propertyList);

    useEffect(()=>{
        if(!date && !persons && !searchText){
            setProperties(propertyList);
            return ;
        }

        const getProperties = async ()=>{
            let data = await PropertyService.filterProperties(date, persons);
            
            console.log("Filtered data =", data);

            if (searchText) {
                data = data.filter((p:any)=>{
                    console.log("p",searchText,"name",p.name);
                    return p.name.toLowerCase().includes(searchText.toLowerCase())
                });
            }
            console.log("data",data);
            
            setProperties(data);
        };
        getProperties();
    },[ date,persons,searchText, propertyList ]);

    if(!properties){
        return <p>Loading..</p>
    }
  return (
    <div className='d-flex flex-wrap gap-3 mx-3 align-items-center justify-content-center'>
        {   
            properties.map((p:any)=>(
                <PropertyCard key={p.id} property={p} />
            ))
        }
    </div>
  )
}
