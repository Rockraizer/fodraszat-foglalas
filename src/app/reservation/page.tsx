"use client";
import { useState } from "react";
import Header from "../header";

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

export default function ReservationPage() {
  const today = new Date();
  const [selectedService, setSelectedService] = useState(services[0]);
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const days = getDaysInMonth(currentYear, currentMonth);
  const slots = getTimeSlots(selectedService.duration);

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
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Az első nap hétköznap indexe (hétfő=0)
  const firstDayIndex = (days[0].getDay() + 6) % 7;

  return (
    <div className="font-sans min-h-screen bg-[#222831]">
      <Header />
      <main className="flex flex-col items-center pt-28">
        <h1 className="text-2xl font-bold mb-8 text-[#222831]">Időpontfoglalás</h1>
        {/* Szolgáltatás választó */}
        <div className="flex gap-4 mb-8">
          {services.map((service) => (
            <button
              key={service.name}
              className={`px-4 py-2 rounded ${
                selectedService.name === service.name
                  ? "bg-[#00ADB5] text-white"
                  : "bg-[#EEEEEE] text-[#222831]"
              }`}
              onClick={() => {
                setSelectedService(service);
                setSelectedTime(null);
              }}
            >
              {service.name}
            </button>
          ))}
        </div>
        {/* Naptár + Időpontok */}
        <div className="flex gap-8 w-full max-w-4xl">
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
                  setSelectedDay(null);
                  setSelectedTime(null);
                }}
                className="text-[#00ADB5] text-xl px-2"
              >
                &lt;
              </button>
              <span className="font-bold text-lg text-[#222831]">
                {today.toLocaleString("default", { month: "long" })} {currentYear}
              </span>
              <button
                onClick={() => {
                  if (currentMonth === 11) {
                    setCurrentMonth(0);
                    setCurrentYear(currentYear + 1);
                  } else {
                    setCurrentMonth(currentMonth + 1);
                  }
                  setSelectedDay(null);
                  setSelectedTime(null);
                }}
                className="text-[#00ADB5] text-xl px-2"
              >
                &gt;
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center mb-1">
              {weekDays.map((wd) => (
                <div key={wd} className="text-xs text-[#393E46] font-semibold py-1">
                  {wd}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {/* Üres cellák az első nap előtt */}
              {Array.from({ length: firstDayIndex }).map((_, i) => (
                <div key={"empty" + i}></div>
              ))}
              {days.map((day) => {
                const key = day.toISOString().slice(0, 10);
                const isSelected =
                  selectedDay &&
                  day.getFullYear() === selectedDay.getFullYear() &&
                  day.getMonth() === selectedDay.getMonth() &&
                  day.getDate() === selectedDay.getDate();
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
                      setSelectedDay(day);
                      setSelectedTime(null);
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
            <div className="text-center font-semibold mb-2 text-[#222831]">
              Időpont
            </div>
            <div className="text-center text-[#222831] mb-2 font-bold">
              {selectedDay
                ? selectedDay.toISOString().slice(0, 10)
                : "Válassz napot"}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {selectedDay &&
                slots.map((time) => {
                  const bookedSlot = isBooked(selectedDay, time);
                  return (
                    <button
                      key={time}
                      disabled={bookedSlot}
                      className={`py-2 rounded ${
                        bookedSlot
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                          : selectedTime === time
                          ? "bg-[#00ADB5] text-white"
                          : "bg-[#EEEEEE] text-[#222831] hover:bg-[#00ADB5] hover:text-white"
                      }`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
        {/* Foglalás gomb */}
        <button
          className="mt-8 px-8 py-3 bg-[#00ADB5] text-[#222831] rounded font-bold disabled:bg-gray-400"
          disabled={!selectedDay || !selectedTime}
        >
          Foglalás
        </button>
      </main>
    </div>
  );
}
