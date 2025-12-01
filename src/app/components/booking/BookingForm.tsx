'use client'
import React, { useState } from 'react'
import ToastMessage from '../ToastMessage';
import { BookingService } from '@/app/services/booking-service';

export default function BookingForm({propertyId, capacity}:{propertyId:number, capacity: number}) {
    
    console.log("propIdin booking",propertyId);
    
    
    const [ persons, setPersons ] = useState(1);
    const [date, setDate] = useState("");
    const [error, setError] = useState("");

    const increment = () => {
        if (persons < 100) setPersons(prev => prev + 1);
    };

    const decrement = () => {
        if (persons > 1) setPersons(prev => prev - 1);
    };

      const handleFormSubmit = async (e:any)=>{
        e.preventDefault();

        const bookingData = {
            userId:2,
            propertyId,
            date,
            persons
        }
        
        const res = await BookingService.createBooking(bookingData);
        console.log("Booking response =", res);
        
        const result = await res.json();
        if(result.success == false){
          setError(result.message);
            // alert(result.message)
        }
        else{ 
          setError(result.message);
          setDate("");
          setPersons(1);
          
        }
        console.log("Response:", result);
      }
    return (
    <>
        <form onSubmit={handleFormSubmit} className="p-4 border rounded shadow-sm d-flex flex-column">
          <div className="mb-3">
            <label htmlFor="date" className="form-label">
              Select Date
            </label>
            <input 
            type="date" 
            className="form-control" 
            id="date" 
            value={date}
            onChange={(e)=> setDate(e.target.value)}
            required />
          </div>

          <div className="mb-3">
            <label htmlFor="people" className="form-label">
              Number of People
            </label>
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={decrement}
              >
                -
              </button>

              <input
                type="number"
                id="people"
                className="form-control text-center"
                min="1"
                max="100"
                value={persons}
                onChange={(e) => setPersons(Number(e.target.value))}
                style={{ width: "70px" }}
                required
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={increment}
              >
                +
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-auto">
            Submit
          </button>
        </form>
         {error && <ToastMessage message={error} />}
    </> 
    )
}
