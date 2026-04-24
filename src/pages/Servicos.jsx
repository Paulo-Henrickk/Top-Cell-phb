import React from 'react';
import { Smartphone, BatteryCharging, Wrench, Headphones, ShieldCheck, Clock, Award } from 'lucide-react';
import { services } from '../data/mockData';

const Servicos = () => {
  const serviceDetails = [
    {
      icon: Smartphone,
      title: 'Troca de Tela',
      description: 'Substituição de tela com peças de alta qualidade. Trabalhamos com displays originais e compatíveis premium.',
      features: ['Peças originais', 'Garantia incluída', 'Instalação rápida']
    },
    {
      icon: BatteryCharging,
      title: 'Troca de Bateria',
      description: 'Baterias de alta durabilidade para dar nova vida ao seu smartphone. Aumente a autonomia do seu aparelho.',
      features: ['Baterias premium', 'Maior durabilidade', 'Teste de qualidade']
    },
    {
      icon: Wrench,
      title: 'Manutenção Geral',
      description: 'Diagnóstico completo e reparos especializados. Nossa equipe técnica está pronta para resolver qualquer problema.',
      features: ['Diagnóstico gratuito', 'Técnicos especializados', 'Equipamentos modernos']
    },
    {
      icon: Headphones,
      title: 'Acessórios',
      description: 'Ampla variedade de acessórios originais e de qualidade para proteger e personalizar seu smartphone.',
      features: ['Capas premium', 'Películas de vidro', 'Carregadores originais']
    }
  ];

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
              Nossos <span className="text-orange-500">Serviços</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Assistência técnica especializada com garantia de qualidade
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {serviceDetails.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-orange-500/50 transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="flex items-start space-x-6">
                    <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center space-x-2 text-sm text-gray-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Por que escolher a <span className="text-orange-500">TopCell</span>?
            </h2>
            <p className="text-gray-400 text-lg">
              Qualidade e confiança em cada serviço prestado
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-4">
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Garantia Inclusa</h3>
              <p className="text-gray-400 leading-relaxed">
                Todos os nossos serviços incluem garantia para sua total tranquilidade
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Rapidez</h3>
              <p className="text-gray-400 leading-relaxed">
                Serviços realizados com agilidade sem comprometer a qualidade
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Qualidade</h3>
              <p className="text-gray-400 leading-relaxed">
                Utilizamos apenas peças de alta qualidade e técnicos especializados
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Como <span className="text-orange-500">Funciona</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Processo simples e transparente
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="relative">
                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center space-y-4 hover:border-orange-500/50 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white text-xl font-bold">
                    1
                  </div>
                  <h3 className="text-xl font-bold text-white">Entre em Contato</h3>
                  <p className="text-gray-400">
                    Fale conosco pelo WhatsApp e descreva o problema
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-8 h-0.5 bg-gradient-to-r from-orange-500 to-transparent"></div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center space-y-4 hover:border-orange-500/50 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white text-xl font-bold">
                    2
                  </div>
                  <h3 className="text-xl font-bold text-white">Diagnóstico</h3>
                  <p className="text-gray-400">
                    Avaliamos seu aparelho e fornecemos um orçamento
                  </p>
                </div>
                <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-8 h-0.5 bg-gradient-to-r from-orange-500 to-transparent"></div>
              </div>

              <div>
                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center space-y-4 hover:border-orange-500/50 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white text-xl font-bold">
                    3
                  </div>
                  <h3 className="text-xl font-bold text-white">Reparo</h3>
                  <p className="text-gray-400">
                    Realizamos o serviço com qualidade e entregamos pronto
                  </p>
                </div>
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
              Precisa de assistência técnica?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Entre em contato conosco e resolva o problema do seu smartphone
            </p>
            <a
              href="https://wa.me/5586981018325"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50"
            >
              <span>Solicitar Orçamento</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Servicos;
