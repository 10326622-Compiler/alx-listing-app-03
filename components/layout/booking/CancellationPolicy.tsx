import React from 'react';

const CancellationPolicy = () => (
  <div className="bg-white p-6 shadow-md rounded-lg mt-6">
    <h2 className="text-xl font-semibold mb-3">Cancellation policy</h2>
    <p className="text-gray-600 leading-relaxed">
      Free cancellation before Aug 23. Cancel before check-in on Aug 24 for a partial refund.
    </p>

    <h2 className="text-xl font-semibold mt-6 mb-3">Ground Rules</h2>
    <ul className="text-gray-600 list-disc list-inside space-y-2">
      <li>Follow the house rules</li>
      <li>Treat your Host's home like your own</li>
    </ul>
  </div>
);

export default CancellationPolicy;