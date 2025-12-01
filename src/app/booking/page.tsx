'use client'
import React, { useEffect, useState } from 'react'
import BookingsList from '../components/booking/BookingsList'
import { PropertyService } from '../services/property-service';
import { BookingService } from '../services/booking-service';

export default function Bookings() {
    const [ bookings, setBookings ] = useState([]);
    
    useEffect(() => {
        const getBookings = async () => {
            const bookingsList = await BookingService.getBookings();
            setBookings(bookingsList);
        };
        getBookings();
        
    },[]);

  return (
    <div className='container'>
        <BookingsList bookingList={bookings}/>
    </div>
  )
}
