import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, LinkedinIcon } from 'lucide-react';
import { EmsiLogo } from './logos/EmsiLogo';
import { BdeLogo } from './logos/BdeLogo';

export function ContactSection() {
  const socialLinks = [
    { 
      name: 'Instagram', 
      icon: <Instagram className="w-5 h-5" />, 
      handle: '@bdejemsiste',
      color: 'bg-pink-100 text-pink-600 hover:bg-pink-200'
    },
    { 
      name: 'LinkedIn', 
      icon: <LinkedinIcon className="w-5 h-5" />, 
      handle: 'BDEJEMSISTE EMSI',
      color: 'bg-blue-100 text-blue-600 hover:bg-blue-200'
    },
    { 
      name: 'Twitter', 
      icon: <Twitter className="w-5 h-5" />, 
      handle: '@BDE_EcoleIng',
      color: 'bg-sky-100 text-sky-600 hover:bg-sky-200'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Contactez-nous</h2>
          <p className="text-xl text-gray-300">
            Une question ? Une suggestion ? L'équipe BDE est là pour vous !
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Info */}
          <div>
            <Card className="bg-gray-800 border-gray-700 mb-8">
              <CardHeader>
                <CardTitle className="text-white">Informations de contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-gray-300">
                  <Mail className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="font-medium">Email principal</p>
                    <p className="text-sm">bde.engenius@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Phone className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="font-medium">Téléphone</p>
                    <p className="text-sm">+212 6 76 60 82 38</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-red-400" />
                  <div>
                    <p className="font-medium">Adresse</p>
                    <p className="text-sm">Bureau BDE - Bâtiment A, 1er étage<br />123 Avenue des Sciences, 75000 Paris</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Social Media */}
          <div>
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Suivez-nous</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className={`justify-start h-auto p-4 ${social.color} border border-gray-600`}
                    >
                      {social.icon}
                      <div className="ml-3 text-left">
                        <p className="font-medium">{social.name}</p>
                        <p className="text-sm opacity-80">{social.handle}</p>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="flex items-center space-x-6 mb-4">
                <EmsiLogo width={120} height={40} />
                <div className="text-gray-400 text-2xl">×</div>
                <BdeLogo width={80} height={40} />
              </div>
              <h3 className="text-xl font-bold">BDE EMSI RABAT</h3>
              <p className="text-gray-400">Votre bureau des étudiants depuis 2020</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © 2026 BDE EMSI. Tous droits réservés.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Fait avec ❤️ par l'équipe BDE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}