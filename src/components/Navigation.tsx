import { Button } from './ui/button';
import { EmsiLogo } from './logos/EmsiLogo';
import { BdeLogo } from './logos/BdeLogo';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  onRegisterClick?: () => void;
  onLoginClick?: () => void;
}

export function Navigation({ onRegisterClick, onLoginClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Événements', href: '#evenements' },
    { label: 'Informations', href: '#informations' },
    { label: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logos */}
          <div className="flex items-center space-x-6">
            <EmsiLogo className="hover:opacity-80 transition-opacity" />
            <div className="h-8 w-px bg-gray-300"></div>
            <BdeLogo className="hover:opacity-80 transition-opacity" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center space-x-3 ml-4">
              <Button variant="outline" size="sm" onClick={onLoginClick}>
                Se connecter
              </Button>
              <Button size="sm" onClick={onRegisterClick}>
                S'inscrire
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-3">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left px-2 py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-col space-y-2 mt-3">
                <Button variant="outline" size="sm" className="w-fit" onClick={onLoginClick}>
                  Se connecter
                </Button>
                <Button size="sm" className="w-fit" onClick={onRegisterClick}>
                  S'inscrire
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}