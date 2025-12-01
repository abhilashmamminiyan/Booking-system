import { serviceBase } from "./service-base";

export class BookingService extends serviceBase {

    static getBookings = async () => {
        const bookingResp = await fetch(this.getUrl('/booking'));
        const bookingData = await bookingResp.json();
        console.log("booking", bookingData);
        return bookingData;
    }

    static createBooking = async (bookingData: any) => {
        console.log("bookingData in service", bookingData);
        const response = await fetch(this.getUrl('/booking'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            
            body: JSON.stringify(bookingData),
        });
        return response;
    }
}