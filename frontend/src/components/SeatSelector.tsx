"use client";

interface SeatSelectorProps {
  seats: any;
  selected: string | null;
  setSelected: (s: string) => void;
}

export default function SeatSelector({ seats, selected, setSelected }: SeatSelectorProps) {
  return (
    <div className="bg-[#111] p-6 rounded-lg border border-gray-800">
      <h2 className="text-xl font-bold text-white mb-4">Select Your Seat</h2>

      <div className="space-y-4">
        {Object.keys(seats).map((row) => (
          <div key={row} className="flex items-center gap-3">
            <span className="w-6 text-gray-400">{row}</span>

            <div className="grid grid-cols-12 gap-2 flex-1">
              {seats[row].map((seat: any) => (
                <button
                  key={seat.id}
                  disabled={seat.booked}
                  onClick={() => setSelected(seat.id)}
                  className={`
                    p-2 rounded text-sm font-medium
                    ${seat.booked ? "bg-red-700 cursor-not-allowed" : ""}
                    ${selected === seat.id ? "bg-green-600" : "bg-gray-700 hover:bg-gray-600"}
                    text-white
                  `}
                >
                  {seat.id}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}