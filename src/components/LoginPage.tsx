import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { EmsiLogo } from './logos/EmsiLogo';
import { BdeLogo } from './logos/BdeLogo';
import { ArrowLeft, Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';

interface LoginPageProps {
  onBack: () => void;
  onSwitchToRegister: () => void;
}

export function LoginPage({ onBack, onSwitchToRegister }: LoginPageProps) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulation de la connexion
    setTimeout(() => {
      console.log('Connexion tentée avec:', formData);
      alert('Connexion réussie ! Bienvenue dans votre espace BDE.');
      setIsLoading(false);
      onBack();
    }, 1500);
  };

  const isFormValid = formData.email && formData.password;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-6 pt-20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-100 rounded-full opacity-10 animate-pulse"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <EmsiLogo width={100} height={35} />
            <div className="text-2xl text-gray-400">×</div>
            <BdeLogo width={70} height={35} />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Bon retour !
          </h1>
          <p className="text-gray-600">
            Connectez-vous à votre espace BDE pour accéder à tous vos événements
          </p>
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl flex items-center justify-center gap-2">
              <LogIn className="w-6 h-6 text-purple-600" />
              Connexion
            </CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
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
                  className="bg-white transition-all focus:scale-[1.02]"
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Mot de passe
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Votre mot de passe"
                    value={formData.password}
                    onChange={(e) => updateFormData('password', e.target.value)}
                    className="bg-white pr-10 transition-all focus:scale-[1.02]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="rememberMe"
                    checked={formData.rememberMe}
                    onCheckedChange={(checked: boolean) => updateFormData('rememberMe', checked)}
                  />
                  <Label htmlFor="rememberMe" className="text-sm">
                    Se souvenir de moi
                  </Label>
                </div>
                <button
                  type="button"
                  className="text-sm text-purple-600 hover:text-purple-700 transition-colors underline"
                >
                  Mot de passe oublié ?
                </button>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={!isFormValid || isLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-[1.02] disabled:hover:scale-100"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Connexion en cours...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <LogIn className="w-4 h-4" />
                    Se connecter
                  </div>
                )}
              </Button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">
                    Première visite ?
                  </span>
                </div>
              </div>

              {/* Switch to Register */}
              <Button
                type="button"
                variant="outline"
                onClick={onSwitchToRegister}
                className="w-full border-purple-200 text-purple-600 hover:bg-purple-50 transition-all transform hover:scale-[1.02]"
              >
                Créer un compte étudiant
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Back Button */}
        <div className="mt-6 text-center">
          <Button
            variant="ghost"
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Button>
        </div>

        {/* Registration Section for New Users */}
        <Card className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 overflow-hidden">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎓</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Nouveau à EMSI ?</h3>
                <p className="text-gray-600 mb-6">
                  Rejoignez la communauté étudiante et ne manquez aucun événement du BDE !
                </p>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-1 gap-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600">✓</span>
                  </div>
                  <span>Accès à tous les événements BDE</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600">✓</span>
                  </div>
                  <span>Notifications des nouveaux événements</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600">✓</span>
                  </div>
                  <span>Réductions exclusives partenaires</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600">✓</span>
                  </div>
                  <span>Système de parrainage personnalisé</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={onSwitchToRegister}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all"
                >
                  🚀 Créer mon compte étudiant
                </Button>
                <p className="text-xs text-gray-500">
                  Inscription gratuite • Moins de 2 minutes
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Note */}
        <p className="text-center text-xs text-gray-500 mt-4">
          🔒 Connexion sécurisée - Vos données sont protégées
        </p>

        
      </div>
    </div>
  );
}