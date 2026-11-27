import { useState } from 'react';
import toast from 'react-hot-toast';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const schedule = {
  Monday: [
    { time: '06:00', class: 'Strength & Powerlifting', trainer: 'Kasun Perera', duration: '60 min', spots: 8 },
    { time: '08:00', class: 'Morning Yoga', trainer: 'Nadeesha Fernando', duration: '75 min', spots: 15 },
    { time: '10:00', class: 'CrossFit WOD', trainer: 'Dilani Jayawardena', duration: '45 min', spots: 3 },
    { time: '17:00', class: 'Boxing Fundamentals', trainer: 'Rohan Silva', duration: '60 min', spots: 10 },
    { time: '19:00', class: 'HIIT Burn', trainer: 'Dilani Jayawardena', duration: '45 min', spots: 6 },
  ],
  Tuesday: [
    { time: '07:00', class: 'Spin Class', trainer: 'Dilani Jayawardena', duration: '45 min', spots: 12 },
    { time: '09:00', class: 'Pilates Core', trainer: 'Nadeesha Fernando', duration: '60 min', spots: 10 },
    { time: '12:00', class: 'Lunchtime Lifting', trainer: 'Kasun Perera', duration: '50 min', spots: 7 },
    { time: '18:00', class: 'MMA Conditioning', trainer: 'Rohan Silva', duration: '75 min', spots: 5 },
    { time: '20:00', class: 'Evening Yoga', trainer: 'Nadeesha Fernando', duration: '60 min', spots: 14 },
  ],
  Wednesday: [
    { time: '06:00', class: 'Olympic Lifting', trainer: 'Kasun Perera', duration: '90 min', spots: 6 },
    { time: '10:00', class: 'Mindfulness & Stretch', trainer: 'Nadeesha Fernando', duration: '60 min', spots: 20 },
    { time: '12:00', class: 'CrossFit WOD', trainer: 'Dilani Jayawardena', duration: '45 min', spots: 4 },
    { time: '17:00', class: 'Boxing Advanced', trainer: 'Rohan Silva', duration: '60 min', spots: 8 },
    { time: '19:30', class: 'Body Pump', trainer: 'Dilani Jayawardena', duration: '50 min', spots: 11 },
  ],
  Thursday: [
    { time: '07:00', class: 'Morning Flow Yoga', trainer: 'Nadeesha Fernando', duration: '60 min', spots: 16 },
    { time: '09:00', class: 'Functional Strength', trainer: 'Kasun Perera', duration: '60 min', spots: 9 },
    { time: '12:00', class: 'Spin Express', trainer: 'Dilani Jayawardena', duration: '30 min', spots: 15 },
    { time: '18:00', class: 'Combat HIIT', trainer: 'Rohan Silva', duration: '45 min', spots: 7 },
    { time: '20:00', class: 'Recovery & Mobility', trainer: 'Nadeesha Fernando', duration: '60 min', spots: 18 },
  ],
  Friday: [
    { time: '06:00', class: 'Power Hour', trainer: 'Kasun Perera', duration: '60 min', spots: 10 },
    { time: '08:00', class: 'Vinyasa Yoga', trainer: 'Nadeesha Fernando', duration: '75 min', spots: 12 },
    { time: '12:00', class: 'Lunchtime HIIT', trainer: 'Dilani Jayawardena', duration: '30 min', spots: 5 },
    { time: '17:00', class: 'Friday Sparring', trainer: 'Rohan Silva', duration: '90 min', spots: 6 },
    { time: '19:00', class: 'Weekend Warrior Prep', trainer: 'Kasun Perera', duration: '60 min', spots: 8 },
  ],
  Saturday: [
    { time: '08:00', class: 'Weekend CrossFit', trainer: 'Dilani Jayawardena', duration: '60 min', spots: 2 },
    { time: '10:00', class: 'Open Powerlifting', trainer: 'Kasun Perera', duration: '120 min', spots: 10 },
    { time: '12:00', class: 'Yoga in the Studio', trainer: 'Nadeesha Fernando', duration: '90 min', spots: 20 },
    { time: '15:00', class: 'Boxing Workshop', trainer: 'Rohan Silva', duration: '90 min', spots: 12 },
  ],
  Sunday: [
    { time: '09:00', class: 'Sunday Reset Yoga', trainer: 'Nadeesha Fernando', duration: '90 min', spots: 25 },
    { time: '11:00', class: 'Open Gym Strength', trainer: 'Kasun Perera', duration: '120 min', spots: 15 },
    { time: '14:00', class: 'Recovery Spin', trainer: 'Dilani Jayawardena', duration: '45 min', spots: 18 },
  ],
};

const today = new Date().getDay();
const dayMap = [6, 0, 1, 2, 3, 4, 5]; // JS Sunday=0, map to Mon=0 index

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(days[dayMap[today] ?? 0]);
  const [booked, setBooked] = useState({});

  const classes = schedule[activeDay] || [];

  const handleBook = (cls) => {
    const key = `${activeDay}-${cls.time}-${cls.class}`;
    if (booked[key]) {
      setBooked((prev) => ({ ...prev, [key]: false }));
      toast('Booking cancelled', { icon: '↩️' });
    } else {
      setBooked((prev) => ({ ...prev, [key]: true }));
      toast.success(`Booked ${cls.class} on ${activeDay} at ${cls.time}!`);
    }
  };

  return (
    <section id="schedule" className="py-28 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#FF5722] text-sm font-semibold uppercase tracking-widest mb-3">Never Miss a Session</p>
          <h2
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-5xl md:text-6xl text-white leading-none mb-4"
          >
            CLASS SCHEDULE
          </h2>
          <p className="text-[#888888] max-w-xl mx-auto">
            Browse our weekly timetable and book your spot in advance. Spaces are limited.
          </p>
        </div>

        {/* Day Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold uppercase tracking-wide transition-all duration-200 ${
                activeDay === day
                  ? 'bg-[#FF5722] text-white shadow-lg shadow-[#FF5722]/30'
                  : 'bg-[#1A1A1A] border border-[#2A2A2A] text-[#888888] hover:border-[#FF5722]/40 hover:text-white'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl overflow-hidden">
          <div className="hidden md:grid grid-cols-5 bg-[#111111] border-b border-[#2A2A2A] px-6 py-4 text-xs font-semibold uppercase tracking-widest text-[#888888]">
            <span>Time</span>
            <span className="col-span-2">Class</span>
            <span>Trainer</span>
            <span className="text-right">Spots Left</span>
          </div>
          {classes.map((cls, i) => {
            const key = `${activeDay}-${cls.time}-${cls.class}`;
            const isBooked = !!booked[key];
            const spotsLeft = isBooked ? cls.spots - 1 : cls.spots;

            return (
              <div
                key={i}
                className="flex flex-col gap-3 md:grid md:grid-cols-5 md:items-center px-4 sm:px-6 py-4 sm:py-5 border-b border-[#2A2A2A] last:border-0 hover:bg-[#FF5722]/5 transition-colors group"
              >
                <div className="flex items-start justify-between gap-3 md:contents">
                  <span
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    className="text-[#FF5722] text-xl shrink-0"
                  >
                    {cls.time}
                  </span>
                  <div className="flex-1 md:col-span-2">
                    <p className="text-white font-semibold text-sm">{cls.class}</p>
                    <p className="text-[#888888] text-xs mt-0.5">⏱ {cls.duration}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 md:contents">
                  <span className="text-[#CCCCCC] text-sm">{cls.trainer}</span>
                  <div className="flex items-center justify-end gap-3">
                    <span
                      className={`text-sm font-semibold whitespace-nowrap ${
                        spotsLeft <= 3
                          ? 'text-red-400'
                          : spotsLeft <= 7
                          ? 'text-yellow-400'
                          : 'text-green-400'
                      }`}
                    >
                      {spotsLeft} spots
                    </span>
                    <button
                      onClick={() => handleBook(cls)}
                      disabled={!isBooked && spotsLeft === 0}
                      className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-all duration-200 whitespace-nowrap ${
                        isBooked
                          ? 'bg-green-500/20 border border-green-500/40 text-green-400 hover:bg-green-500/30'
                          : spotsLeft === 0
                          ? 'bg-[#2A2A2A] text-[#555555] cursor-not-allowed'
                          : 'bg-[#FF5722]/10 border border-[#FF5722]/30 text-[#FF5722] hover:bg-[#FF5722] hover:text-white'
                      }`}
                    >
                      {isBooked ? 'Booked ✓' : 'Book'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
