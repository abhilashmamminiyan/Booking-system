import React from "react";

export default function BookingCard({ booking }: any) {
    console.log("card:", booking);
    console.log("propert", booking.property);
    
  return (
    <div
      key={booking.id}
      style={{
        border: "1px solid black",
        margin: "10px",
        padding: "10px",
        minWidth: "300px",
      }}
    >
      <p>Booking ID: {booking.id}</p><br/>
      <p>Property Name: {booking.property.name}</p>
      <p>Date: {booking.date}</p>
      <p>Number of Persons: {booking.persons}</p>
    </div>
  );
}
