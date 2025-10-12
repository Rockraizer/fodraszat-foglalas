"use client";
import { useState } from "react";
import Header from "../Header";
import CancelBooking from "../CancelBooking";
import DateTimePicker from "../../components/DateTimePicker";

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
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [successMsg, setSuccessMsg] = useState("");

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
  const weekDays = ["H", "K", "Sze", "Cs", "P", "Szo", "V"];

  // Az első nap hétköznap indexe (hétfő=0)
  const firstDayIndex = (days[0].getDay() + 6) % 7;

  return (
    <div className="font-sans min-h-screen bg-[#222831]">
      <Header />
      <main className="flex flex-col items-center pt-16 md:pt-28">
        <div className="bg-[#A7C7E7] rounded-lg p-4 md:p-6 mt-8 md:mt-12 mx-auto w-full max-w-full md:max-w-4xl">
          <h1 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-[#222831]">
            Időpontfoglalás
          </h1>
          {/* Szolgáltatás, dátum és időpont választó */}
          <DateTimePicker
            date={selectedDay}
            setDate={setSelectedDay}
            time={selectedTime}
            setTime={setSelectedTime}
            showService={true}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
          />

          {/* Név, email, telefonszám */}
          <div className="flex flex-col gap-4 mt-6 md:flex-row">
            <input
              type="text"
              placeholder="Név"
              className="px-4 py-2 rounded bg-[#EEEEEE] text-[#222831] focus:outline-none w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-2 rounded bg-[#EEEEEE] text-[#222831] focus:outline-none w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Telefonszám"
              className="px-4 py-2 rounded bg-[#EEEEEE] text-[#222831] focus:outline-none w-full"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          {email && !isValidEmail(email) && (
            <div className="text-red-500 text-sm mt-1">
              Kérlek, érvényes email címet adj meg!
            </div>
          )}
          {phone && !isValidPhone(phone) && (
            <div className="text-red-500 text-sm mt-1">
              Kérlek, magyar telefonszámot adj meg! (pl. +36301234567 vagy
              06301234567)
            </div>
          )}
          {/* Foglalás gomb */}
          <button
            className="mt-6 md:mt-8 px-4 md:px-8 py-2 md:py-3 bg-[#00ADB5] text-[#222831] rounded font-bold disabled:bg-gray-400 w-full md:w-auto"
            disabled={
              !selectedDay ||
              !selectedTime ||
              !name.trim() ||
              !isValidEmail(email) ||
              !isValidPhone(phone) ||
              !selectedService
            }
            onClick={handleBooking}
          >
            Foglalás
          </button>
          {successMsg && (
            <div className="fixed top-8 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded shadow-lg z-50 animate-fade-in">
              {successMsg}
            </div>
          )}
        </div>
        {/* Foglalás törlése komponens */}
        <CancelBooking />
        <footer className="mt-8 md:mt-12 text-xs text-center text-[#EEEEEE] dark:text-white/50">
          &copy; 2025 P9 Fodrászat. Minden jog fenntartva.
        </footer>
      </main>
    </div>
  );

  function handleBooking() {
    setSuccessMsg("Foglalás sikeres!");
    setSelectedDay(null);
    setSelectedTime(null);
    setName("");
    setEmail("");
    setPhone("");
    setTimeout(() => setSuccessMsg(""), 3000);
  }

  function isValidEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone: string) {
    return /^(?:\+36|06)\d{9}$/.test(phone.replace(/\s+/g, ""));
  }
}
