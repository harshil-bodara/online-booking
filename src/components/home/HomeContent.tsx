import React, { useState } from 'react';
import { FiCalendar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

// Helper to get days in a month
function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

// Helper to get the weekday of the first day of the month (0=Sunday)
function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

// Generate calendar grid for a given month/year
function generateCalendar(year: number, month: number) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfWeek = getFirstDayOfWeek(year, month);
  const weeks: { day?: number; price?: number | null }[][] = [];
  let currentDay = 1;
  for (let week = 0; week < 6; week++) {
    const weekArr = [];
    for (let day = 0; day < 7; day++) {
      if ((week === 0 && day < firstDayOfWeek) || currentDay > daysInMonth) {
        weekArr.push({});
      } else {
        weekArr.push({ day: currentDay, price: 10 }); // Default price $10
        currentDay++;
      }
    }
    weeks.push(weekArr);
    if (currentDay > daysInMonth) break;
  }
  return weeks;
}

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

type SelectedCell = { row: number; col: number };

const HomeContent = () => {
  // State for month/year
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selected, setSelected] = useState<SelectedCell[]>([]);

  // Generate calendar for current month/year
  const calendar = generateCalendar(year, month);

  const isSelected = (row: number, col: number) =>
    selected.some(sel => sel.row === row && sel.col === col);

  const handleSelect = (row: number, col: number, price: number | null) => {
    if (price === null || price === undefined) return;
    if (isSelected(row, col)) {
      setSelected(selected.filter(sel => !(sel.row === row && sel.col === col)));
    } else {
      setSelected([...selected, { row, col }]);
    }
  };

  // Calculate total nights and price
  const selectedCells = selected
    .map(sel => calendar[sel.row][sel.col])
    .filter(cell => cell && cell.price != null);
  const totalNights = selectedCells.length;
  const totalPrice = selectedCells.reduce((sum, cell) => sum + (cell.price || 0), 0);

  // Month navigation
  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
    setSelected([]); // Clear selection on month change
  };
  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
    setSelected([]); // Clear selection on month change
  };

  return (
    <div className="bg-[#bb7fc7] min-h-screen w-full flex items-center justify-center px-2 sm:px-4">
      <main className="w-full max-w-7xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-8 md:gap-20 lg:gap-32 px-2 sm:px-4 md:px-8 lg:px-12 py-6 md:py-8 mx-auto">
        <section className="flex flex-col justify-center items-start max-w-full md:max-w-lg w-full md:w-1/2 text-white pt-6 md:pt-0">
          <div className="mb-6 sm:mb-10">
            <FiCalendar size={72} color="#2e2540" />
          </div>
          <h1 className="font-extrabold text-xl sm:text-2xl md:text-4xl lg:text-5xl leading-tight mb-3 sm:mb-4 text-left text-white select-none" style={{ outline: 'none' }}>
            Booking Calendar
            <br />
            + Pricing
          </h1>
          <p className="text-[#2e2540] text-sm sm:text-base md:text-lg font-bold mb-6 sm:mb-8 md:mb-10 max-w-[340px] text-left">
            Click on dates to add to or subtract from the total price and number of nights.
          </p>
          <div className="flex items-center gap-3 sm:gap-4 mt-2">
            <img
              alt="Black and white photo of a man with glasses and a cap, facing left"
              className="rounded-full w-10 h-10 sm:w-12 sm:h-12 md:w-12 md:h-12"
              height="48"
              src="https://storage.googleapis.com/a1aa/image/cccb5b3c-5de8-4ab3-ce56-e9bda36c7333.jpg"
              width="48"
            />
            <div className="text-[#2e2540] text-xs sm:text-sm md:text-base leading-tight py-1 sm:py-2 px-2 sm:px-3">
              <p className="font-bold text-[12px] sm:text-[14px] md:text-[16px] leading-tight">Nate Greenwall</p>
              <p className="font-normal text-[10px] sm:text-[12px] md:text-[13px] leading-tight">User Experience Person</p>
              <a className="text-[9px] sm:text-[11px] md:text-[12px] leading-tight underline" href="#">
                Community Profile
              </a>
            </div>
          </div>
        </section>
        <section
          aria-label="Online Booking Calendar"
          className="bg-white rounded-2xl sm:rounded-3xl shadow-lg w-full max-w-full sm:max-w-[420px] md:max-w-[500px] min-h-[420px] sm:min-h-[500px] md:min-h-[540px] px-3 sm:px-6 md:px-10 pt-6 sm:pt-8 pb-8 sm:pb-10 flex flex-col gap-4 sm:gap-6 md:ml-0 mx-auto md:justify-start"
        >
          <h2 className="text-center text-[#2e2540] font-semibold text-lg sm:text-xl mb-1 sm:mb-2">Online Booking</h2>
          <div className="flex items-center justify-between mb-2">

            <button onClick={handlePrevMonth} className="w-10 h-10 flex items-center justify-center rounded-full bg-black/30 text-white text-3xl transition">
              <FiChevronLeft />
            </button>
            <p className="text-center text-[#2e2540] text-base sm:text-lg tracking-wide font-semibold">
              {monthNames[month]} {year}
            </p>
            <button onClick={handleNextMonth} className="w-10 h-10 flex items-center justify-center rounded-full bg-black/30 text-white text-3xl transition">
              <FiChevronRight />
            </button>
          </div>
          <div className="overflow-x-auto w-full">
            <table className="w-full min-w-[340px] text-center text-sm sm:text-base font-semibold text-[#2e2540] mb-6 sm:mb-8 border-separate border-spacing-x-1 sm:border-spacing-x-2 border-spacing-y-1 sm:border-spacing-y-2 select-none">
              <thead>
                <tr>
                  <th className="font-bold text-xs sm:text-base">Su</th>
                  <th className="font-bold text-xs sm:text-base">Mo</th>
                  <th className="font-bold text-xs sm:text-base">Tu</th>
                  <th className="font-bold text-xs sm:text-base">We</th>
                  <th className="font-bold text-xs sm:text-base">Th</th>
                  <th className="font-bold text-xs sm:text-base">Fr</th>
                  <th className="font-bold text-xs sm:text-base">Sa</th>
                </tr>
              </thead>
              <tbody>
                {calendar.map((row, rowIdx) => (
                  <tr key={rowIdx}>
                    {row.map((cell, colIdx) => {
                      if (!cell.day) return <td key={colIdx}></td>;
                      const isCellSelected = isSelected(rowIdx, colIdx);
                      const isSelectable = cell.price != null;
                      const cellClass =
                        isSelectable
                          ? isCellSelected
                            ? 'bg-[#a46ca9] text-white cursor-pointer border-2 border-[#7c3aad]'
                            : 'bg-white text-[#2e2540] cursor-pointer hover:bg-[#ede6f3] border '
                          : 'bg-[#ede6f3] text-[#bfb8c3] border border-black';
                      return (
                        <td
                          key={colIdx}
                          className={`rounded-md p-2 sm:px-3 font-semibold align-middle ${cellClass}`}
                          onClick={() => handleSelect(rowIdx, colIdx, cell.price ?? null)}
                          style={{ transition: 'background 0.2s' }}
                        >
                          <div className="flex flex-col items-center">
                            <span className="text-xs sm:text-base font-semibold leading-tight">
                              {cell.day}    
                            </span>
                            <span className="text-[11px] sm:text-[13px] font-normal leading-tight text-[#2e2540]">
                              {cell.price != null ? `$${cell.price}` : '--'}
                            </span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col sm:flex-row border border-[#e6e1e8] rounded-md overflow-hidden text-[#2e2540] text-xs sm:text-sm font-semibold">
            <div className="flex-1 flex items-center justify-center p-2 sm:p-4 border-b sm:border-b-0 sm:border-r border-[#e6e1e8]">
              Select Dates To
              <br className="hidden sm:block" />
              See Total Cost
            </div>
            <div className="flex-1 flex flex-col items-center justify-center p-2 sm:p-4 bg-[#e6e1e8]">
              <span>
                Total for <strong>{totalNights} night{totalNights !== 1 ? 's' : ''}</strong>
              </span>
              <span className="text-base sm:text-lg font-extrabold mt-1">${totalPrice}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomeContent; 