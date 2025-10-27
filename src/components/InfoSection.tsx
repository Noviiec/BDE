import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Clock, MapPin, Users, Crown, Star, Trophy, Heart, Mail, Linkedin } from 'lucide-react';

export function InfoSection() {
  const importantDates = [
    {
      date: "2 Septembre 2025",
      event: "Jour de rentrée",
      type: "urgent",
      icon: <Calendar className="w-5 h-5" />
    },
    {
      date: "3-4 Septembre",
      event: "Journées d'intégration",
      type: "event",
      icon: <Users className="w-5 h-5" />
    },
    {
      date: "9 Septembre",
      event: "Début des cours",
      type: "info",
      icon: <Clock className="w-5 h-5" />
    },
    {
      date: "15 Septembre",
      event: "Soirée de bienvenue BDE",
      type: "event",
      icon: <MapPin className="w-5 h-5" />
    }
  ];

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'urgent': return 'destructive';
      case 'event': return 'default';
      default: return 'secondary';
    }
  };

  const teamMembers = [
    // Président avec couleur gold
    {
      id: 1,
      name: "Fares Benmenana",
      role: "Président",
      specialization: "Génie Financier  - 4ème année",
      image: "",
      description: "Leader visionnaire, passionné d'innovation et de développement étudiant.",
      email: "fares.beb@gmail.com",
      linkedin: "fares-benmenana-8a2471184",
      color: "from-yellow-400 via-yellow-500 to-amber-600",
      icon: <Crown className="w-5 h-5" />,
      isPresident: true
    },
    // Autres membres avec couleur uniforme
    {
      id: 2,
      name: "Lina Laarej",
      role: "Vice-Présidente",
      specialization: "Génie Informatique - 3ème année",
      image: "",
      description: "Experte en communication et organisation d'événements innovants.",
      email: "vice-president@bde-emsi.ma",
      linkedin: "sarah-dubois-bde",
      color: "from-slate-600 to-slate-700",
      icon: <Star className="w-5 h-5" />,
      isPresident: false
    },
    {
      id: 3,
      name: "Yassine Errahmouni",
      role: "Responsable événementiel",
      specialization: "Génie Informatique - 4ème année",
      image: "",
      description: "Spécialiste en gestion financière et optimisation budgétaire.",
      email: "tresorier@bde-emsi.ma",
      linkedin: "lucas-bernard-bde",
      color: "from-slate-600 to-slate-700",
      icon: <Trophy className="w-5 h-5" />,
      isPresident: false
    },
    {
      id: 4,
      name: "Med Amine Bentoumi",
      role: "Responsable conception & design",
      specialization: "Génie Informatique - 5ème année",
      image: 'src/images/amin.jpeg',
      description: "Coordination administrative et gestion documentaire précise.",
      email: "abentoumi809@gmail.com",
      linkedin: "med-amine-bentoumi-a69809344",
      color: "from-slate-600 to-slate-700",
      icon: <Heart className="w-5 h-5" />,
      isPresident: false
    },
    {
      id: 5,
      name: "Alae Azzaoui",
      role: "Responsable photographie",
      specialization: "Génie Informatique - 4ème année",
      image: "",
      description: "Créateur d'expériences mémorables et d'événements exceptionnels.",
      email: "evenements@bde-emsi.ma",
      linkedin: "mehdi-alami-bde",
      color: "from-slate-600 to-slate-700",
      icon: <Calendar className="w-5 h-5" />,
      isPresident: false
    },
    {
      id: 6,
      name: "Marwa Lotfi",
      role: "Responsable Communication",
      specialization: "Génie Informatique - 2ème année",
      image: "",
      description: "Stratège digitale et experte en communication multicanal.",
      email: "communication@bde-emsi.ma",
      linkedin: "fatima-benali-bde",
      color: "from-slate-600 to-slate-700",
      icon: <Mail className="w-5 h-5" />,
      isPresident: false
    },
    {
      id: 7,
      name: "Youssouf Laassel",
      role: "Responsable des clubs",
      specialization: "Génie Industriel - 3ème année",
      image: "",
      description: "Développeur de relations stratégiques et négociateur expérimenté.",
      email: "partenariats@bde-emsi.ma",
      linkedin: "youssef-tazi-bde",
      color: "from-slate-600 to-slate-700",
      icon: <Users className="w-5 h-5" />,
      isPresident: false
    },
    {
      id: 8,
      name: "Jihane El Aabassi",
      role: "Responsable administratif",
      specialization: "Génie Financier - 4ème année",
      image: "",
      description: "Organisatrice de compétitions sportives et promotrice du bien-être.",
      email: "sports@bde-emsi.ma",
      linkedin: "amina-khoury-bde",
      color: "from-slate-600 to-slate-700",
      icon: <Trophy className="w-5 h-5" />,
      isPresident: false
    },
    {
      id: 9,
      name: "Aya Benzine",
      role: "Responsable logistique",
      specialization: "Génie Informatique - 4ème année",
      image: "",
      description: "Passionné d'arts et organisateur d'événements culturels enrichissants.",
      email: "culture@bde-emsi.ma",
      linkedin: "omar-benjelloun-bde",
      color: "from-slate-600 to-slate-700",
      icon: <Star className="w-5 h-5" />,
      isPresident: false
    },
    {
      id: 10,
      name: "Kenza El Baz",
      role: "Responsable média",
      specialization: "Génie Informatique - 4ème année",
      image: "",
      description: "Visionnaire technologique et catalyseuse de projets innovants.",
      email: "innovation@bde-emsi.ma",
      linkedin: "salma-idrissi-bde",
      color: "from-slate-600 to-slate-700",
      icon: <Crown className="w-5 h-5" />,
      isPresident: false
    }
  ];

  return (
    <section id="informations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Informations importantes</h2>
          <p className="text-xl text-gray-600">
            Toutes les dates clés à retenir pour bien démarrer votre année
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {importantDates.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  {item.icon}
                  <Badge variant={getBadgeVariant(item.type)}>
                    {item.type === 'urgent' ? 'Urgent' : 
                     item.type === 'event' ? 'Événement' : 'Info'}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{item.date}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{item.event}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* L'équipe BDE 2026 */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              L'équipe BDE 2026
            </h3>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Une équipe passionnée pour votre année étudiante
            </p>
          </div>

          {/* Grille compacte et responsive */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {teamMembers.map((member) => (
              <Card key={member.id} className={`group relative overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border ${
                member.isPresident 
                  ? 'border-yellow-300 bg-gradient-to-br from-yellow-50 to-amber-50' 
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}>
                {/* Top border mini */}
                <div className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r ${
                  member.isPresident 
                    ? 'from-yellow-400 to-amber-500' 
                    : 'from-slate-600 to-slate-700'
                }`}></div>
                
                <CardContent className="p-3 md:p-4 text-center">
                  {/* Photo Profile compacte */}
                  <div className="relative mb-3">
                    <div className={`w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full p-1 shadow-md transition-shadow ${
                      member.isPresident 
                        ? 'bg-gradient-to-br from-yellow-400 to-amber-500' 
                        : 'bg-gradient-to-br from-slate-600 to-slate-700'
                    }`}>
                      <div className="w-full h-full rounded-full overflow-hidden bg-white p-0.5">
                        <ImageWithFallback
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full rounded-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>
                    
                    {/* Role Icon mini */}
                    <div className={`absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full flex items-center justify-center text-white shadow-sm ${
                      member.isPresident 
                        ? 'bg-gradient-to-br from-yellow-400 to-amber-500' 
                        : 'bg-gradient-to-br from-slate-600 to-slate-700'
                    }`}>
                      {React.cloneElement(member.icon, { className: 'w-3 h-3' })}
                    </div>
                  </div>

                  {/* Member Info ultra compacte */}
                  <div className="space-y-1.5">
                    <div>
                      <h4 className={`font-bold text-xs md:text-sm leading-tight ${
                        member.isPresident ? 'text-amber-800' : 'text-gray-800'
                      }`}>{member.name}</h4>
                      <Badge variant="secondary" className={`text-xs px-1.5 py-0.5 ${
                        member.isPresident 
                          ? 'bg-yellow-100 text-amber-700 border-yellow-200' 
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}>
                        {member.role}
                      </Badge>
                    </div>
                    
                    {/* Masquer certains détails sur mobile pour gagner de l'espace */}
                    <p className="hidden md:block text-xs text-gray-500">{member.specialization}</p>
                    
                    {/* Contact Icons mini */}
                    <div className="flex justify-center space-x-1 pt-1">
                      <a
                        href={`https://www.linkedin.com/in/${member.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-1 rounded-full transition-all ${
                          member.isPresident 
                            ? 'bg-yellow-100 text-amber-600 hover:bg-yellow-200' 
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        <Linkedin className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Team Stats compacte */}
          <div className="mt-8 bg-gradient-to-r from-slate-50 to-gray-50 rounded-2xl p-6 border border-gray-200">
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-yellow-600 mb-1">5+</div>
                <p className="text-gray-600 text-xs">Années leadership</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-700 mb-1">75+</div>
                <p className="text-gray-600 text-xs">Événements</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-700 mb-1">800+</div>
                <p className="text-gray-600 text-xs">Étudiants</p>
              </div>
              <div className="hidden md:block">
                <div className="text-2xl font-bold text-slate-700 mb-1">25+</div>
                <p className="text-gray-600 text-xs">Partenaires</p>
              </div>
              <div className="hidden md:block">
                <div className="text-2xl font-bold text-slate-700 mb-1">24/7</div>
                <p className="text-gray-600 text-xs">À votre écoute</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Info Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-blue-50 border-blue-200 hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <MapPin className="w-5 h-5" />
                Localisation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-700 mb-2">Campus Principal</p>
              <p className="text-gray-600">Avenue Mohamed VI<br />Casablanca, Maroc</p>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200 hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <Clock className="w-5 h-5" />
                Horaires
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-700 mb-2">Bureau BDE</p>
              <p className="text-gray-600">Lun - Ven: 8h00 - 18h00<br />Sam: 9h00 - 12h00</p>
            </CardContent>
          </Card>

          <Card className="bg-purple-50 border-purple-200 hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-800">
                <Users className="w-5 h-5" />
                Contact BDE
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-purple-700 mb-2">Bureau des Étudiants</p>
              <p className="text-gray-600">bde@emsi.ma<br />+212 5 22 XX XX XX</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}