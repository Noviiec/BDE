import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { EmsiLogo } from './logos/EmsiLogo';
import { BdeLogo } from './logos/BdeLogo';

interface HeroProps {
  onRegisterClick?: () => void;
  onLoginClick?: () => void;
}

export function Hero({ onRegisterClick, onLoginClick }: HeroProps) {
  return (
    <div id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://emsi.ma/wp-content/uploads/2024/05/EMSI-recrutement.webp"
          alt="Campus engineering"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        
        <Badge variant="secondary" className="mb-6 px-4 py-2">
          Rentrée 2026 🎓
        </Badge>
        
       <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
          Bienvenue au Bureau des étudiants
          <span className="text-blue-400 block">EMSI Rabat</span>
        </h1>
        
        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          Une nouvelle année commence ! Découvrez tous les événements, 
          activités et services organisés par votre BDE pour une rentrée 
          inoubliable.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="px-8 py-3" onClick={onRegisterClick}>
            S'inscrire maintenant
          </Button>
          
        </div>
        
        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-8 max-w-md mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">14.500</div>
            <div className="text-gray-300">Étudiants</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">20+</div>
            <div className="text-gray-300">Événements</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">10</div>
            <div className="text-gray-300">Associations</div>
          </div>
           <div className="text-center">
            <div className="text-3xl font-bold text-white">39</div>
            <div className="text-gray-300">ans d'excellence</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">5</div>
            <div className="text-gray-300">Villes</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">20.000</div>
            <div className="text-gray-300">lauréats</div>
          </div>
        </div>
      </div>
    </div>
  );
}