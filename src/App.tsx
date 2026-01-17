import { useState } from 'react';
import { Home } from './components/Home';
import { ReservationDetails } from './components/ReservationDetails';
import { CustomerDetails } from './components/CustomerDetails';
import { Confirmation } from './components/Confirmation';

export type ReservationData = {
  date: string;
  time: string;
  guests: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

type Screen = 'home' | 'reservation' | 'customer' | 'confirmation';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [reservationData, setReservationData] = useState<Partial<ReservationData>>({
    guests: 2,
  });

  const handleStartReservation = () => {
    setCurrentScreen('reservation');
  };

  const handleReservationDetails = (data: Pick<ReservationData, 'date' | 'time' | 'guests'>) => {
    setReservationData((prev) => ({ ...prev, ...data }));
    setCurrentScreen('customer');
  };

  const handleCustomerDetails = (data: Pick<ReservationData, 'firstName' | 'lastName' | 'email' | 'phone'>) => {
    setReservationData((prev) => ({ ...prev, ...data }));
    setCurrentScreen('confirmation');
  };

  const handleBackToHome = () => {
    setReservationData({ guests: 2 });
    setCurrentScreen('home');
  };

  const handleBack = () => {
    if (currentScreen === 'customer') {
      setCurrentScreen('reservation');
    } else if (currentScreen === 'reservation') {
      setCurrentScreen('home');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {currentScreen === 'home' && (
        <Home onReserve={handleStartReservation} />
      )}
      {currentScreen === 'reservation' && (
        <ReservationDetails
          initialData={reservationData}
          onSubmit={handleReservationDetails}
          onBack={handleBack}
        />
      )}
      {currentScreen === 'customer' && (
        <CustomerDetails
          onSubmit={handleCustomerDetails}
          onBack={handleBack}
        />
      )}
      {currentScreen === 'confirmation' && (
        <Confirmation
          reservation={reservationData as ReservationData}
          onBackToHome={handleBackToHome}
        />
      )}
    </div>
  );
}
