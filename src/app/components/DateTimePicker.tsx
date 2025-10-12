import React, { useState } from "react";

const services = [
  { name: "Hajvágás", duration: 30 },
  { name: "Festés", duration: 60 },
  { name: "Gyerek hajvágás", duration: 20 },
];

const openingHours = { start: 8, end: 19 }; // 8:00-19:00

function getDaysInMonth(year: number, month: number) {
  const date = new Date(year, month, 1);
  const days = [];
  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return days;
}

function getTimeSlots(duration: number) {
  const slots = [];
  for (let h = openingHours.start; h < openingHours.end; h++) {
    for (let m = 0; m < 60; m += duration) {
      slots.push(
        `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`
      );
    }
  }
  return slots;
}

// Példa foglalt időpontokra (később backendből jönne)
const booked: { [date: string]: string[] } = {
  "2025-10-08": ["13:00", "14:00"],
  "2025-10-09": ["09:00"],
};

export default function DateTimePicker({
  date,
  setDate,
  time,
  setTime,
  showService = true,
  bookedOnly = false,
  selectedService,
  setSelectedService,
}: {
  date: Date | null;
  setDate: (d: Date | null) => void;
  time: string | null;
  setTime: (t: string | null) => void;
  showService?: boolean;
  bookedOnly?: boolean;
  selectedService?: { name: string; duration: number };
  setSelectedService?: (s: { name: string; duration: number }) => void;
}) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  // Ha nincs külső selectedService, legyen belső
  const [internalService, setInternalService] = useState(services[0]);
  const service = selectedService || internalService;
  const setService = setSelectedService || setInternalService;

  const days = getDaysInMonth(currentYear, currentMonth);
  const slots = getTimeSlots(service.duration);

  function isBooked(day: Date, time: string) {
    const key = day.toISOString().slice(0, 10);
    return booked[key]?.includes(time);
  }

  function isToday(day: Date) {
    return (
      day.getFullYear() === today.getFullYear() &&
      day.getMonth() === today.getMonth() &&
      day.getDate() === today.getDate()
    );
  }

  // Hét napjai rövidítve
  const weekDays = ["H", "K", "Sze", "Cs", "P", "Szo", "V"];

  // Az első nap hétköznap indexe (hétfő=0)
  const firstDayIndex = (days[0].getDay() + 6) % 7;

  // Csak foglalt napok
  const bookedDates = Object.keys(booked);
  const filteredDays = bookedOnly
    ? days.filter((d) => bookedDates.includes(d.toISOString().slice(0, 10)))
    : days;

  // Csak foglalt időpontok
  function getFilteredSlots(day: Date) {
    if (!bookedOnly) return slots;
    const key = day.toISOString().slice(0, 10);
    return booked[key] || [];
  }

  return (
    <div className="bg-[#A7C7E7] rounded-lg mx-auto">
      {/* Szolgáltatás választó */}
      {showService && (
        <div className="flex gap-4 mb-8">
          {services.map((serviceItem) => (
            <button
              key={serviceItem.name}
              className={`px-4 py-2 rounded ${
                service.name === serviceItem.name
                  ? "bg-[#00ADB5] text-white"
                  : "bg-[#EEEEEE] text-[#222831]"
              }`}
              onClick={() => {
                setService(serviceItem);
                setTime(null);
              }}
            >
              {serviceItem.name}
            </button>
          ))}
        </div>
      )}
      {/* Naptár + Időpontok */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-8 w-full max-w-4xl">
        {/* Naptár */}
        <div className="bg-[#EEEEEE] rounded-lg shadow p-4 flex-1">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => {
                if (currentMonth === 0) {
                  setCurrentMonth(11);
                  setCurrentYear(currentYear - 1);
                } else {
                  setCurrentMonth(currentMonth - 1);
                }
                setDate(null);
                setTime(null);
              }}
              className="text-[#00ADB5] text-xl px-2"
            >
              &lt;
            </button>
            <span className="font-bold text-lg text-[#222831]">
              {new Date(currentYear, currentMonth)
                .toLocaleString("hu-HU", { month: "long" })
                .replace(/^./, (m) => m.toUpperCase())}{" "}
              {currentYear}
            </span>
            <button
              onClick={() => {
                if (currentMonth === 11) {
                  setCurrentMonth(0);
                  setCurrentYear(currentYear + 1);
                } else {
                  setCurrentMonth(currentMonth + 1);
                }
                setDate(null);
                setTime(null);
              }}
              className="text-[#00ADB5] text-xl px-2"
            >
              &gt;
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {weekDays.map((wd, i) => (
              <div
                key={wd + i}
                className="text-xs text-[#393E46] font-semibold py-1"
              >
                {wd}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {/* Üres cellák az első nap előtt */}
            {Array.from({ length: firstDayIndex }).map((_, i) => (
              <div key={"empty" + i}></div>
            ))}
            {filteredDays.map((day) => {
              const key = day.toISOString().slice(0, 10);
              const isSelected =
                date &&
                day.getFullYear() === date.getFullYear() &&
                day.getMonth() === date.getMonth() &&
                day.getDate() === date.getDate();
              return (
                <button
                  key={key}
                  className={`w-10 h-10 rounded flex items-center justify-center
                    ${
                      isSelected
                        ? "bg-[#00ADB5] text-white font-bold"
                        : isToday(day)
                        ? "border border-[#00ADB5] text-[#222831] font-bold"
                        : "bg-[#EEEEEE] text-[#222831]"
                    }
                    hover:bg-[#00ADB5] hover:text-white transition`}
                  onClick={() => {
                    setDate(day);
                    setTime(null);
                  }}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
        {/* Időpontok */}
        <div className="bg-[#EEEEEE] rounded-lg shadow p-4 flex-1 min-w-[220px]">
          <div className="text-center text-[#222831] mb-2 font-bold">
            {date
              ? date.toLocaleDateString("hu-HU", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  weekday: "long",
                })
              : "Válassz napot"}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {date &&
              (bookedOnly
                ? (booked[date.toISOString().slice(0, 10)] || []).map(
                    (slotTime) => (
                      <button
                        key={slotTime}
                        className={`py-2 rounded ${
                          time === slotTime
                            ? "bg-[#00ADB5] text-white"
                            : "bg-[#EEEEEE] text-[#222831] hover:bg-[#00ADB5] hover:text-white"
                        }`}
                        onClick={() => setTime(slotTime)}
                      >
                        {slotTime}
                      </button>
                    )
                  )
                : slots.map((slotTime) => {
                    const bookedSlot = isBooked(date, slotTime);
                    return (
                      <button
                        key={slotTime}
                        disabled={bookedSlot}
                        className={`py-2 rounded ${
                          bookedSlot
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : time === slotTime
                            ? "bg-[#00ADB5] text-white"
                            : "bg-[#EEEEEE] text-[#222831] hover:bg-[#00ADB5] hover:text-white"
                        }`}
                        onClick={() => setTime(slotTime)}
                      >
                        {slotTime}
                      </button>
                    );
                  }))}
          </div>
        </div>
      </div>
    </div>
  );
}