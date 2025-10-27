import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, MapPin, Users, Euro, Star, Clock, Trophy, Code } from 'lucide-react';

interface EventsSectionProps {
  onRegisterClick?: () => void;
}

export function EventsSection({ onRegisterClick }: EventsSectionProps) {
  const events = [
    {
      id: 1,
      title: "Journée d'Intégration",
      date: "3-4 Sept",
      time: "9h00 - 18h00",
      location: "Campus + Parc Villette",
      participants: "200+",
      price: "Gratuit",
      description: "Découvrez l'école et créez des liens durables avec vos futurs camarades.",
      image: "src/images/IMG_9719.jpg",
      status: "Inscriptions ouvertes",
      featured: true,
      color: "from-blue-500 to-cyan-500",
      icon: <Users className="w-5 h-5" />,
      linkedin: "johndoe"
    },
    {
      id: 2,
      title: "Soirée de Bienvenue BDE",
      date: "15 Sept",
      time: "19h00 - 02h00",
      location: "Salle des Fêtes",
      participants: "150",
      price: "15€",
      description: "Soirée festive avec DJ, buffet et animations pour célébrer la rentrée.",
      image: "src/images/IMG_9720.jpg",
      status: "Bientôt disponible",
      featured: false,
      color: "from-purple-500 to-pink-500",
      icon: <Star className="w-5 h-5" />,
      linkedin: "janedoe"
    },
    {
      id: 3,
      title: "Workshop Tech",
      date: "22 Sept",
      time: "14h00 - 17h00",
      location: "Labo Informatique",
      participants: "30",
      price: "10€",
      description: "Ateliers pratiques sur les technologies émergentes et l'innovation.",
      image: "src/images/IMG_9721.jpg",
      status: "Inscriptions ouvertes",
      featured: false,
      color: "from-green-500 to-emerald-500",
      icon: <Code className="w-5 h-5" />,
      linkedin: "alexsmith"
    },
    {
      id: 4,
      title: "Tournoi Sportif",
      date: "29 Sept",
      time: "10h00 - 16h00",
      location: "Terrain de Sport",
      participants: "100",
      price: "5€",
      description: "Compétitions sportives inter-promotions avec récompenses.",
      image: "src/images/IMG_9719.jpg",
      status: "Inscriptions ouvertes",
      featured: false,
      color: "from-orange-500 to-red-500",
      icon: <Trophy className="w-5 h-5" />,
      linkedin: "maryjohnson"
    }
  ];

  return (
    <section id="evenements" className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Événements à venir
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les événements organisés par votre BDE pour une rentrée mémorable et enrichissante
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {events.map((event) => (
            <Card key={event.id} className={`group relative overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm ${event.featured ? 'ring-2 ring-blue-400 shadow-blue-100' : ''}`}>
              {/* Featured Badge */}
              {event.featured && (
                <div className="absolute top-0 left-0 right-0 z-10">
                  <div className={`bg-gradient-to-r ${event.color} text-white text-center py-2`}>
                    <Badge variant="secondary" className="bg-white/90 text-gray-800 shadow-md">
                      ⭐ Événement Phare
                    </Badge>
                  </div>
                </div>
              )}
              
              {/* Image Section */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${event.color} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                
                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  <Badge 
                    variant={event.status === 'Inscriptions ouvertes' ? 'default' : 'secondary'}
                    className="shadow-lg"
                  >
                    {event.status === 'Inscriptions ouvertes' ? '✅ Ouvert' : '⏳ Bientôt'}
                  </Badge>
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-3 left-3">
                  <div className={`bg-gradient-to-r ${event.color} text-white px-3 py-1 rounded-full shadow-lg`}>
                    <span className="font-semibold">{event.price}</span>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <CardContent className="p-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg bg-gradient-to-r ${event.color} text-white`}>
                      {event.icon}
                    </div>
                    <CardTitle className="text-lg leading-tight">{event.title}</CardTitle>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
                </div>

                {/* Event Details */}
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-4 h-4 text-purple-500" />
                    <span className="text-sm">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Users className="w-4 h-4 text-orange-500" />
                    <span className="text-sm">{event.participants} participants</span>
                  </div>
                </div>
                
                {/* Action Button */}
                <Button 
                  className={`w-full mt-4 font-medium ${
                    event.status === 'Inscriptions ouvertes' 
                      ? `bg-gradient-to-r ${event.color} hover:shadow-lg hover:scale-105 border-0` 
                      : ''
                  } transition-all duration-200`}
                  variant={event.status === 'Inscriptions ouvertes' ? 'default' : 'secondary'}
                  disabled={event.status !== 'Inscriptions ouvertes'}
                  onClick={event.status === 'Inscriptions ouvertes' ? onRegisterClick : undefined}
                >
                  {event.status === 'Inscriptions ouvertes' ? '🎫 S\'inscrire maintenant' : 'Bientôt disponible'}
                </Button>

                {/* LinkedIn Profile Link */}
                <a
                  href={`https://www.linkedin.com/in/${event.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  Voir le profil LinkedIn
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Services BDE - Version moderne */}
        <div className="relative">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
          </div>
          
          <div className="relative bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-xl">
            <div className="text-center mb-8">
              <Badge variant="secondary" className="mb-4 px-4 py-2">
                🚀 Services BDE
              </Badge>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Votre écosystème étudiant
              </h3>
              <p className="text-gray-600 mt-2">Des services pensés pour enrichir votre expérience étudiante</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-blue-200 group-hover:shadow-xl transition-shadow">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">1</span>
                  </div>
                </div>
                <h4 className="font-bold mb-3 text-lg">Parrainage</h4>
                <p className="text-gray-600 leading-relaxed">Système de parrainage personnalisé pour accompagner les nouveaux étudiants dans leur intégration</p>
              </div>
              
              <div className="group text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-green-200 group-hover:shadow-xl transition-shadow">
                    <Calendar className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">2</span>
                  </div>
                </div>
                <h4 className="font-bold mb-3 text-lg">Événements</h4>
                <p className="text-gray-600 leading-relaxed">Organisation d'événements variés et innovants tout au long de l'année académique</p>
              </div>
              
              <div className="group text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-purple-200 group-hover:shadow-xl transition-shadow">
                    <MapPin className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">3</span>
                  </div>
                </div>
                <h4 className="font-bold mb-3 text-lg">Partenariats</h4>
                <p className="text-gray-600 leading-relaxed">Réductions exclusives et avantages privilégiés chez nos partenaires locaux et nationaux</p>
              </div>
            </div>
            
            {/* Call to action */}
            <div className="text-center mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600 mb-4">Plus de 15 services à découvrir</p>
              <Button variant="outline" className="bg-white/80 hover:bg-white border-gray-300">
                Découvrir tous nos services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}