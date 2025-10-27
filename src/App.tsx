import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { InfoSection } from './components/InfoSection';
import { EventsSection } from './components/EventsSection';
import { ContactSection } from './components/ContactSection';
import { RegistrationPage } from './components/RegistrationPage';
import { LoginPage } from './components/LoginPage';

type PageState = 'home' | 'login' | 'register';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageState>('home');

  const handleShowRegistration = () => {
    setCurrentPage('register');
  };

  const handleShowLogin = () => {
    setCurrentPage('login');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  const handleSwitchToRegister = () => {
    setCurrentPage('register');
  };

  const handleSwitchToLogin = () => {
    setCurrentPage('login');
  };

  if (currentPage === 'register') {
    return <RegistrationPage onBack={handleBackToHome} />;
  }

  if (currentPage === 'login') {
    return <LoginPage onBack={handleBackToHome} onSwitchToRegister={handleSwitchToRegister} />;
  }

  return (
    <div className="min-h-screen">
      <Navigation 
        onRegisterClick={handleShowRegistration} 
        onLoginClick={handleShowLogin}
      />
      <Hero 
        onRegisterClick={handleShowRegistration}
        onLoginClick={handleShowLogin}
      />
      <InfoSection />
      <EventsSection onRegisterClick={handleShowLogin} />
      <ContactSection />
    </div>
  );
}