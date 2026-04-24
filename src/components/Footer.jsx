import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { companyInfo } from '../data/mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-2 rounded-lg">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Smartphone Store<span className="text-orange-500"> PI</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {companyInfo.slogan}. Sua loja de confiança para smartphones e acessórios.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-white font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link to="/produtos" className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
                  Produtos
                </Link>
              </li>
              <li>
                <Link to="/servicos" className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Regiões de Atendimento */}
          <div>
            <h3 className="text-white font-semibold mb-4">Atendemos</h3>
            <ul className="space-y-2">
              {companyInfo.regions.map((region, index) => (
                <li key={index} className="flex items-center space-x-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span>{region}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={companyInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 text-sm transition-colors group"
                >
                  <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  <span>{companyInfo.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 text-sm transition-colors group"
                >
                  <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>{companyInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={companyInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-orange-500 text-sm transition-colors group"
                >
                  <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>{companyInfo.instagram}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} Smartphone Store PI. Todos os direitos reservados.
          </p>
          <div className="flex items-center space-x-4">
            <a
              href={companyInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-gradient-to-br hover:from-orange-500 hover:to-amber-600 flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            >
              <Instagram className="w-5 h-5 text-gray-400 hover:text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
