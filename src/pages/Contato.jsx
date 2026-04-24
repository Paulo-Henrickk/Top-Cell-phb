import React from 'react';
import { Phone, Instagram, MapPin, Clock, Mail, MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/mockData';

const Contato = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Entre em <span className="text-orange-500">Contato</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Estamos prontos para atender você da melhor forma
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* WhatsApp Card */}
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-br from-green-500/10 to-green-600/10 backdrop-blur-sm border border-green-500/20 hover:border-green-500/50 rounded-3xl p-10 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-500/20"
            >
              <div className="flex items-start space-x-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">WhatsApp</h3>
                  <p className="text-gray-400 mb-4">
                    Fale conosco agora mesmo e tire suas dúvidas
                  </p>
                  <p className="text-green-400 text-xl font-semibold">{companyInfo.phoneFormatted}</p>
                  <div className="inline-flex items-center space-x-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-lg text-sm font-medium mt-4">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span>Disponível agora</span>
                  </div>
                </div>
              </div>
            </a>

            {/* Instagram Card */}
            <a
              href={companyInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-br from-orange-500/10 to-pink-500/10 backdrop-blur-sm border border-orange-500/20 hover:border-orange-500/50 rounded-3xl p-10 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/20"
            >
              <div className="flex items-start space-x-6">
                <div className="bg-gradient-to-br from-orange-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">Instagram</h3>
                  <p className="text-gray-400 mb-4">
                    Siga-nos e acompanhe novidades e promoções
                  </p>
                  <p className="text-orange-400 text-xl font-semibold">{companyInfo.instagram}</p>
                  <div className="inline-flex items-center space-x-2 bg-orange-500/10 text-orange-400 px-4 py-2 rounded-lg text-sm font-medium mt-4">
                    <span>Seguir agora</span>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
              Informações de <span className="text-orange-500">Atendimento</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Regiões Atendidas</h3>
                    <div className="space-y-1">
                      {companyInfo.regions.map((region, index) => (
                        <p key={index} className="text-gray-400 text-sm">{region}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Horário de Atendimento</h3>
                    <p className="text-gray-400 text-sm">Segunda a Sexta: 9h às 18h</p>
                    <p className="text-gray-400 text-sm">Sábado: 9h às 13h</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Telefone</h3>
                    <p className="text-gray-400 text-sm">{companyInfo.phoneFormatted}</p>
                    <p className="text-gray-400 text-xs mt-1">Ligações e WhatsApp</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Redes Sociais</h3>
                    <p className="text-gray-400 text-sm">{companyInfo.instagram}</p>
                    <p className="text-gray-400 text-xs mt-1">Novidades e promoções</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
              Perguntas <span className="text-orange-500">Frequentes</span>
            </h2>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <h3 className="text-lg font-bold text-white mb-2">Como faço para comprar?</h3>
                <p className="text-gray-400 leading-relaxed">
                  Entre em contato pelo WhatsApp, escolha seu produto e nossa equipe te auxiliará com todas as informações e formas de pagamento.
                </p>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <h3 className="text-lg font-bold text-white mb-2">Vocês entregam em todo Brasil?</h3>
                <p className="text-gray-400 leading-relaxed">
                  Atualmente realizamos entregas nas regiões do Piauí (PI), Ceará (CE) e Maranhão (MA).
                </p>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <h3 className="text-lg font-bold text-white mb-2">Os produtos têm garantia?</h3>
                <p className="text-gray-400 leading-relaxed">
                  Sim! Todos os nossos produtos e serviços contam com garantia de qualidade.
                </p>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <h3 className="text-lg font-bold text-white mb-2">Posso parcelar minha compra?</h3>
                <p className="text-gray-400 leading-relaxed">
                  Sim! Oferecemos parcelamento em até 18x para facilitar sua compra.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-orange-500/10 to-amber-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ainda tem dúvidas?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Nossa equipe está pronta para atender você!
            </p>
            <a
              href="https://wa.me/5586981018325"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contato;
