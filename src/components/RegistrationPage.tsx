import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { EmsiLogo } from './logos/EmsiLogo';
import { BdeLogo } from './logos/BdeLogo';
import { ArrowLeft, ArrowRight, Check, Mail, Phone, User, GraduationCap, Heart, Calendar } from 'lucide-react';

interface RegistrationPageProps {
  onBack: () => void;
}

export function RegistrationPage({ onBack }: RegistrationPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Étape 1: Informations personnelles
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Étape 2: Informations académiques
    level: '',
    specialization: '',
    studentId: '',
    // Étape 3: Préférences et intérêts
    interests: [] as string[],
    events: [] as string[],
    newsletter: false,
    terms: false
  });

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayField = (field: 'interests' | 'events', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Ici vous pourriez envoyer les données à votre backend
    console.log('Inscription complétée:', formData);
    alert('Inscription réussie ! Vous recevrez un email de confirmation.');
    onBack();
  };

  const interestOptions = [
    { id: 'tech', label: 'Technologies', icon: '💻' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'culture', label: 'Culture', icon: '🎭' },
    { id: 'music', label: 'Musique', icon: '🎵' },
    { id: 'gaming', label: 'Jeux vidéo', icon: '🎮' },
    { id: 'art', label: 'Arts créatifs', icon: '🎨' }
  ];

  const eventOptions = [
    { id: 'integration', label: "Journée d'Intégration", price: 'Gratuit' },
    { id: 'welcome', label: 'Soirée de Bienvenue', price: '15€' },
    { id: 'workshop', label: 'Ateliers Tech', price: '10€' },
    { id: 'party', label: 'Soirée Étudiante', price: '20€' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-6 pt-20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
      </div>

      <div className="relative w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <EmsiLogo width={100} height={35} />
            <div className="text-2xl text-gray-400">×</div>
            <BdeLogo width={70} height={35} />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Rejoignez l'aventure BDE
          </h1>
          <p className="text-gray-600">
            Inscrivez-vous en quelques étapes pour ne rien manquer de la rentrée 2025
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">Étape {currentStep} sur {totalSteps}</span>
            <span className="text-sm text-gray-500">{Math.round(progress)}% complété</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Form Card */}
        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl">
              {currentStep === 1 && "Informations personnelles"}
              {currentStep === 2 && "Informations académiques"}
              {currentStep === 3 && "Vos préférences"}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Étape 1: Informations personnelles */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-in slide-in-from-right-5 duration-300">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Prénom
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="Votre prénom"
                      value={formData.firstName}
                      onChange={(e) => updateFormData('firstName', e.target.value)}
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom</Label>
                    <Input
                      id="lastName"
                      placeholder="Votre nom"
                      value={formData.lastName}
                      onChange={(e) => updateFormData('lastName', e.target.value)}
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email étudiant
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre.email@emsi.ma"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    className="bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Téléphone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+212 6 XX XX XX XX"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                    className="bg-white"
                  />
                </div>
              </div>
            )}

            {/* Étape 2: Informations académiques */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-in slide-in-from-right-5 duration-300">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Niveau d'études
                  </Label>
                  <Select onValueChange={(value: string) => updateFormData('level', value)}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Sélectionnez votre niveau" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1ere">1ère année</SelectItem>
                      <SelectItem value="2eme">2ème année</SelectItem>
                      <SelectItem value="3eme">3ème année</SelectItem>
                      <SelectItem value="4eme">4ème année</SelectItem>
                      <SelectItem value="5eme">5ème année</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Spécialisation</Label>
                  <Select onValueChange={(value) => updateFormData('specialization', value)}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Votre filière" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="informatique">Ingénierie Informatique et Réseaux</SelectItem>
                      <SelectItem value="telecom">Génie Financier</SelectItem>
                      <SelectItem value="industriel">Génie Industriel</SelectItem>
                      <SelectItem value="civil">Génie Civil</SelectItem>
                      <SelectItem value="electrique">Génie Electrique et Systèmes Intelligents</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="studentId">Numéro étudiant (optionnel)</Label>
                  <Input
                    id="studentId"
                    placeholder="EX: 2025001234"
                    value={formData.studentId}
                    onChange={(e) => updateFormData('studentId', e.target.value)}
                    className="bg-white"
                  />
                </div>
              </div>
            )}

            {/* Étape 3: Préférences et intérêts */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in slide-in-from-right-5 duration-300">
                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    Vos centres d'intérêt
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {interestOptions.map((interest) => (
                      <div key={interest.id} 
                           className={`flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                             formData.interests.includes(interest.id) 
                               ? 'border-blue-500 bg-blue-50' 
                               : 'border-gray-200 hover:border-gray-300'
                           }`}
                           onClick={() => toggleArrayField('interests', interest.id)}>
                        <span className="text-xl">{interest.icon}</span>
                        <span className="text-sm font-medium">{interest.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Événements qui vous intéressent
                  </Label>
                  <div className="space-y-3">
                    {eventOptions.map((event) => (
                      <div key={event.id} 
                           className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                             formData.events.includes(event.id) 
                               ? 'border-green-500 bg-green-50' 
                               : 'border-gray-200 hover:border-gray-300'
                           }`}
                           onClick={() => toggleArrayField('events', event.id)}>
                        <span className="font-medium">{event.label}</span>
                        <Badge variant={event.price === 'Gratuit' ? 'secondary' : 'outline'}>
                          {event.price}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="newsletter"
                      checked={formData.newsletter}
                      onCheckedChange={(checked: boolean | undefined) => updateFormData('newsletter', !!checked)}
                    />
                    <Label htmlFor="newsletter" className="text-sm">
                      Je souhaite recevoir la newsletter du BDE
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={formData.terms}
                      onCheckedChange={(checked: boolean | undefined) => updateFormData('terms', !!checked)}
                    />
                    <Label htmlFor="terms" className="text-sm">
                      J'accepte les conditions générales et la politique de confidentialité
                    </Label>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t">
              <Button
                variant="outline"
                onClick={currentStep === 1 ? onBack : prevStep}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                {currentStep === 1 ? 'Retour' : 'Précédent'}
              </Button>

              {currentStep < totalSteps ? (
                <Button
                  onClick={nextStep}
                  disabled={
                    (currentStep === 1 && (!formData.firstName || !formData.lastName || !formData.email)) ||
                    (currentStep === 2 && (!formData.level || !formData.specialization))
                  }
                  className="flex items-center gap-2"
                >
                  Suivant
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!formData.terms}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Check className="w-4 h-4" />
                  Finaliser l'inscription
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Security Note */}
        <p className="text-center text-xs text-gray-500 mt-4">
          🔒 Vos informations sont sécurisées et ne seront utilisées que dans le cadre des activités du BDE
        </p>
      </div>
    </div>
  );
}