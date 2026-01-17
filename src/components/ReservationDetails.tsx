import { useState, useEffect } from 'react';
import { ChevronLeft, Calendar, Clock, Users, ChevronDown } from 'lucide-react';
import type { ReservationData } from '../App';

type ReservationDetailsProps = {
  initialData: Partial<ReservationData>;
  onSubmit: (data: Pick<ReservationData, 'date' | 'time' | 'guests'>) => void;
  onBack: () => void;
};

export function ReservationDetails({ initialData, onSubmit, onBack }: ReservationDetailsProps) {
  const [date, setDate] = useState(initialData.date || '');
  const [time, setTime] = useState(initialData.time || '');
  const [guests, setGuests] = useState(initialData.guests || 2);
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);

  // Generate available times based on selected date
  useEffect(() => {
    if (date) {
      const times = [
        '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
        '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
        '9:00 PM', '9:30 PM', '10:00 PM'
      ];
      setAvailableTimes(times);
      if (!time) {
        setTime(times[4]); // Default to 7:00 PM
      }
    }
  }, [date]);

  // Set default date to today
  useEffect(() => {
    if (!date) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      setDate(`${yyyy}-${mm}-${dd}`);
    }
  }, []);

  // Get min date (today) and max date (3 months from now)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    return maxDate.toISOString().split('T')[0];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (date && time) {
      onSubmit({ date, time, guests });
    }
  };

  const formatDateDisplay = (dateString: string) => {
    if (!dateString) return '';
    const d = new Date(dateString + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
            <ChevronLeft className="w-6 h-6 text-[#495E57]" />
          </button>
          <div>
            <h1 className="text-lg text-[#495E57]">Reserve a Table</h1>
            <p className="text-sm text-gray-500">Step 1 of 2</p>
          </div>
        </div>
      </header>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        <div className="flex-1 px-6 py-6 space-y-6">
          {/* Date Selection */}
          <div>
            <label className="block text-sm mb-2 text-[#495E57] flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Select Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={getMinDate()}
                max={getMaxDate()}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4CE14] focus:border-transparent"
              />
            </div>
            {date && (
              <p className="mt-2 text-sm text-gray-600">{formatDateDisplay(date)}</p>
            )}
          </div>

          {/* Time Selection */}
          <div>
            <label className="block text-sm mb-2 text-[#495E57] flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Select Time
            </label>
            <div className="grid grid-cols-3 gap-2">
              {availableTimes.map((timeOption) => (
                <button
                  key={timeOption}
                  type="button"
                  onClick={() => setTime(timeOption)}
                  className={`py-3 px-4 rounded-lg border transition-all ${
                    time === timeOption
                      ? 'bg-[#F4CE14] border-[#F4CE14] text-[#495E57]'
                      : 'bg-white border-gray-300 text-gray-700 hover:border-[#F4CE14]'
                  }`}
                >
                  {timeOption}
                </button>
              ))}
            </div>
          </div>

          {/* Number of Guests */}
          <div>
            <label className="block text-sm mb-2 text-[#495E57] flex items-center gap-2">
              <Users className="w-4 h-4" />
              Number of Guests
            </label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setGuests(Math.max(1, guests - 1))}
                disabled={guests <= 1}
                className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-[#F4CE14] transition-colors"
              >
                <span className="text-xl">−</span>
              </button>
              <div className="flex-1 text-center">
                <div className="text-3xl text-[#495E57]">{guests}</div>
                <div className="text-sm text-gray-500">{guests === 1 ? 'guest' : 'guests'}</div>
              </div>
              <button
                type="button"
                onClick={() => setGuests(Math.min(20, guests + 1))}
                disabled={guests >= 20}
                className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-[#F4CE14] transition-colors"
              >
                <span className="text-xl">+</span>
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-500 text-center">
              For parties larger than 20, please call us at (312) 555-0123
            </p>
          </div>

          {/* Summary Card */}
          {date && time && (
            <div className="bg-white border border-gray-200 rounded-lg p-4 mt-6">
              <h3 className="text-sm text-gray-500 mb-3">Reservation Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Date</span>
                  <span className="text-[#495E57]">{formatDateDisplay(date)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time</span>
                  <span className="text-[#495E57]">{time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Guests</span>
                  <span className="text-[#495E57]">{guests} {guests === 1 ? 'person' : 'people'}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Continue Button - Fixed at bottom */}
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
          <button
            type="submit"
            disabled={!date || !time}
            className="w-full bg-[#F4CE14] hover:bg-[#F4CE14]/90 text-[#495E57] py-4 px-6 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      </form>
    </div>
  );
}
