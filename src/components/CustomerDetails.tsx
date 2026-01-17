import { useState } from 'react';
import { ChevronLeft, User, Mail, Phone } from 'lucide-react';
import type { ReservationData } from '../App';

type CustomerDetailsProps = {
  onSubmit: (data: Pick<ReservationData, 'firstName' | 'lastName' | 'email' | 'phone'>) => void;
  onBack: () => void;
};

export function CustomerDetails({ onSubmit, onBack }: CustomerDetailsProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ firstName, lastName, email, phone });
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-numeric characters
    const phoneNumber = value.replace(/\D/g, '');
    
    // Format as (XXX) XXX-XXXX
    if (phoneNumber.length <= 3) {
      return phoneNumber;
    } else if (phoneNumber.length <= 6) {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
    } else {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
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
            <h1 className="text-lg text-[#495E57]">Your Details</h1>
            <p className="text-sm text-gray-500">Step 2 of 2</p>
          </div>
        </div>
      </header>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        <div className="flex-1 px-6 py-6 space-y-6">
          <p className="text-sm text-gray-600">
            Please provide your contact information so we can confirm your reservation.
          </p>

          {/* First Name */}
          <div>
            <label htmlFor="firstName" className="block text-sm mb-2 text-[#495E57] flex items-center gap-2">
              <User className="w-4 h-4" />
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              placeholder="Enter your first name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4CE14] focus:border-transparent"
            />
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="lastName" className="block text-sm mb-2 text-[#495E57] flex items-center gap-2">
              <User className="w-4 h-4" />
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              placeholder="Enter your last name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4CE14] focus:border-transparent"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm mb-2 text-[#495E57] flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="your.email@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4CE14] focus:border-transparent"
            />
            <p className="mt-1 text-sm text-gray-500">We'll send your confirmation here</p>
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm mb-2 text-[#495E57] flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              required
              placeholder="(555) 123-4567"
              maxLength={14}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4CE14] focus:border-transparent"
            />
            <p className="mt-1 text-sm text-gray-500">In case we need to contact you about your reservation</p>
          </div>

          {/* Privacy Note */}
          <div className="bg-[#F4CE14]/10 border border-[#F4CE14]/30 rounded-lg p-4">
            <p className="text-sm text-[#495E57]">
              🔒 Your information is secure and will only be used to manage your reservation at Little Lemon.
            </p>
          </div>
        </div>

        {/* Submit Button - Fixed at bottom */}
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
          <button
            type="submit"
            className="w-full bg-[#F4CE14] hover:bg-[#F4CE14]/90 text-[#495E57] py-4 px-6 rounded-full transition-colors"
          >
            Complete Reservation
          </button>
        </div>
      </form>
    </div>
  );
}
