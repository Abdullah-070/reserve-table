import { Check, Calendar, Clock, Users, Mail, Phone, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { ReservationData } from '../App';

type ConfirmationProps = {
  reservation: ReservationData;
  onBackToHome: () => void;
};

export function Confirmation({ reservation, onBackToHome }: ConfirmationProps) {
  const formatDateDisplay = (dateString: string) => {
    const d = new Date(dateString + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const generateConfirmationNumber = () => {
    return `LL${Date.now().toString().slice(-8)}`;
  };

  const confirmationNumber = generateConfirmationNumber();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Success Header */}
      <div className="bg-[#495E57] text-white px-6 pt-12 pb-8">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-[#F4CE14] rounded-full flex items-center justify-center mb-4">
            <Check className="w-10 h-10 text-[#495E57]" strokeWidth={3} />
          </div>
          <h1 className="text-2xl mb-2">Reservation Confirmed!</h1>
          <p className="text-sm text-gray-200">
            We look forward to serving you
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-6 space-y-6">
        {/* Confirmation Number */}
        <div className="bg-white rounded-lg p-6 text-center border border-gray-200">
          <p className="text-sm text-gray-500 mb-1">Confirmation Number</p>
          <p className="text-2xl text-[#495E57] tracking-wider">{confirmationNumber}</p>
        </div>

        {/* Reservation Details */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h2 className="text-lg text-[#495E57] mb-4">Reservation Details</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F4CE14]/20 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-[#495E57]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="text-[#495E57]">{formatDateDisplay(reservation.date)}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F4CE14]/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#495E57]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Time</p>
                <p className="text-[#495E57]">{reservation.time}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F4CE14]/20 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-[#495E57]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Party Size</p>
                <p className="text-[#495E57]">{reservation.guests} {reservation.guests === 1 ? 'guest' : 'guests'}</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mt-4">
              <p className="text-sm text-gray-500 mb-2">Reserved for</p>
              <p className="text-[#495E57]">{reservation.firstName} {reservation.lastName}</p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h2 className="text-lg text-[#495E57] mb-4">Confirmation Sent To</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <p className="text-sm text-gray-700">{reservation.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <p className="text-sm text-gray-700">{reservation.phone}</p>
            </div>
          </div>
        </div>

        {/* Restaurant Location */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h2 className="text-lg text-[#495E57] mb-4">Little Lemon Location</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-700">123 Mediterranean Ave</p>
                <p className="text-sm text-gray-700">Chicago, IL 60601</p>
              </div>
            </div>
            <div className="relative h-40 rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1651209315802-12190ccfee26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjBkaW5pbmd8ZW58MXx8fHwxNzY1NTIxMDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Restaurant dining area"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-[#F4CE14]/10 border border-[#F4CE14]/30 rounded-lg p-4">
          <h3 className="text-sm text-[#495E57] mb-2">Important Information</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Please arrive on time for your reservation</li>
            <li>• We'll hold your table for 15 minutes</li>
            <li>• Need to modify? Call us at (312) 555-0123</li>
          </ul>
        </div>
      </div>

      {/* Done Button - Fixed at bottom */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
        <button
          onClick={onBackToHome}
          className="w-full bg-[#F4CE14] hover:bg-[#F4CE14]/90 text-[#495E57] py-4 px-6 rounded-full transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}
