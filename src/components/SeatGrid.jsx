import React, { useState } from "react";

function SeatGrid({ total, booked = [], onSelect }) {
  const [selected, setSelected] = useState([]);

  const toggleSeat = (seat) => {
    const alreadySelected = selected.includes(seat);

    const newSelected = alreadySelected
      ? selected.filter((s) => s !== seat)
      : [...selected, seat];

    setSelected(newSelected);
    onSelect(seat, !alreadySelected);
  };

  return (
    <div className="grid grid-cols-8 gap-2 mt-4">
      {Array.from({ length: total }, (_, i) => i + 1).map((num) => {
        const isBooked = booked.includes(num);
        const isSelected = selected.includes(num);

        return (
          <button
            key={num}
            disabled={isBooked}
            className={`p-3 rounded text-sm 
              ${isBooked ? "bg-gray-400 cursor-not-allowed" : ""}
              ${isSelected ? "bg-green-500 text-white" : "bg-blue-100"}
            `}
            onClick={() => toggleSeat(num)}
          >
            {num}
          </button>
        );
      })}
    </div>
  );
}

export default SeatGrid;
