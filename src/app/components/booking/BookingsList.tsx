import React from 'react'
import BookingCard from './BookingCard';

export default function BookingsList({bookingList}: any) {
    const bookings = bookingList; 
  return (
    <div>
        <h1>BookingsList</h1>
        <div className='d-flex flex-wrap align-items-center'>
            {
                bookings.map((booking: any) => (
                    <BookingCard key={booking.id} booking={booking}/>
                ))
            }
        </div>
    </div>
    
  )
}
