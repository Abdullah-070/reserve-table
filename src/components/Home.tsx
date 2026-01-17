import { Calendar, Clock, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type HomeProps = {
  onReserve: () => void;
};

export function Home({ onReserve }: HomeProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-[#495E57] text-white px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#F4CE14] rounded-full flex items-center justify-center">
            <span className="text-2xl">🍋</span>
          </div>
          <div>
            <h1 className="text-xl">Little Lemon</h1>
            <p className="text-sm text-[#F4CE14]">Chicago</p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1758561087076-e647b2e2485a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGVycmFuZWFuJTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc2NTYxMjgxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Mediterranean restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h2 className="text-2xl mb-2">Traditional Mediterranean Cuisine</h2>
          <p className="text-sm opacity-90">Experience the authentic flavors of the Mediterranean</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        <div className="mb-8">
          <h3 className="text-lg mb-4 text-[#495E57]">Why Reserve With Us?</h3>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-[#F4CE14]/20 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-[#495E57]" />
              </div>
              <div>
                <h4 className="text-base mb-1">Instant Confirmation</h4>
                <p className="text-sm text-gray-600">Get immediate confirmation of your reservation</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-[#F4CE14]/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#495E57]" />
              </div>
              <div>
                <h4 className="text-base mb-1">Choose Your Time</h4>
                <p className="text-sm text-gray-600">Select the perfect time that fits your schedule</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-[#F4CE14]/20 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-[#495E57]" />
              </div>
              <div>
                <h4 className="text-base mb-1">Any Party Size</h4>
                <p className="text-sm text-gray-600">From intimate dinners to group celebrations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Special Note */}
        <div className="bg-[#F4CE14]/10 border border-[#F4CE14]/30 rounded-lg p-4 mb-6">
          <p className="text-sm text-[#495E57]">
            🍽️ <strong>Peak Hours:</strong> We recommend booking in advance for Friday and Saturday evenings
          </p>
        </div>
      </div>

      {/* Reserve Button - Fixed at bottom */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
        <button
          onClick={onReserve}
          className="w-full bg-[#F4CE14] hover:bg-[#F4CE14]/90 text-[#495E57] py-4 px-6 rounded-full transition-colors"
        >
          Reserve a Table
        </button>
      </div>
    </div>
  );
}
