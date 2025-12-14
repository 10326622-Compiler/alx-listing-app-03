import React from 'react';

interface BookingDetails {
  propertyName: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
}

const OrderSummary: React.FC<{ bookingDetails: BookingDetails }> = ({ bookingDetails }) => {
  const { propertyName, price, bookingFee, totalNights, startDate } = bookingDetails;
  const grandTotal = bookingFee + price;

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Review Order Details</h2>
      
      <div className="flex items-center mt-4">
        <img
          src="https://via.placeholder.com/150"
          alt="Property"
          className="w-32 h-32 object-cover rounded-md"
        />
        <div className="ml-4">
          <h3 className="text-lg font-semibold">{propertyName}</h3>
          <p className="text-sm text-gray-500 mt-1">⭐ 4.76 (345 reviews)</p>
          <p className="text-sm text-gray-500 mt-1">
            {startDate} • {totalNights} Nights
          </p>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex justify-between text-gray-700">
          <p>Booking Fee</p>
          <p>${bookingFee}</p>
        </div>
        <div className="flex justify-between mt-3 text-gray-700">
          <p>Subtotal</p>
          <p>${price}</p>
        </div>
        <div className="flex justify-between mt-4 pt-4 border-t border-gray-200 font-semibold text-lg">
          <p>Grand Total</p>
          <p>${grandTotal}</p>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;