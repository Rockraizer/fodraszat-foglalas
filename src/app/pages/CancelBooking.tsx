"use client";
import { useState } from "react";
import DateTimePicker from "../components/DateTimePicker";

export default function CancelBooking() {
  const [email, setEmail] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleCancel() {
    setError("");
    const res = await fetch("/api/booking", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        date: date ? date.toISOString().slice(0, 10) : "",
        time,
      }),
    });
    if (res.ok) setSuccess(true);
    else setError("Nem sikerült törölni a foglalást.");
  }

  return (
    <div className="bg-[#A7C7E7] rounded-lg p-6 mt-12 mx-auto max-w-4xl w-full">
      <h1 className="text-2xl font-bold mb-8 text-[#222831]">Foglalás törlése</h1>
      {/* Dátum és időpont választó */}
      <DateTimePicker
        date={date}
        setDate={setDate}
        time={time}
        setTime={setTime}
        showService={false}
        bookedOnly={true}
      />
      {/* Email input */}
      <div className="flex gap-4 mt-8">
          <input
          type="email"
          placeholder="Email cím"
          className="px-4 py-2 rounded bg-[#EEEEEE] text-[#222831] focus:outline-none"
          value={email}
          onChange={e => setEmail(e.target.value)}
          />
      </div> 
      
      <div className="flex gap-4 mt-8">
        <button
        className="bg-[#00ADB5] text-white px-6 py-2 rounded font-bold w-full"
        disabled={!email || !date || !time}
        onClick={handleCancel}
        >
          Törlés
        </button>
      </div>
      
      {success && (
        <div className="mt-2 text-green-600">
          Sikeres törlés! (
          {date && date.toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" })},
          {time} óra
        </div>
      )}
      {error && <div className="mt-2 text-red-600">{error}</div>}
    </div>
  );
}