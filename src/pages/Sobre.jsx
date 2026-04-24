import React from 'react';
import { Target, Heart, Award, Users, MapPin, Truck, CreditCard } from 'lucide-react';
import { companyInfo } from '../data/mockData';

const Sobre = () => {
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
              Sobre a <span className="text-orange-500">TopCell</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Levando tecnologia de qualidade com confiança e excelência
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-orange-500/50 transition-all duration-300">
                <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Nossa Missão</h3>
                <p className="text-gray-400 leading-relaxed">
                  Levar tecnologia de qualidade até você, oferecendo os melhores smartphones 
                  e serviços especializados com confiança e transparência.
                </p>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-orange-500/50 transition-all duration-300">
                <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Nossos Valores</h3>
                <p className="text-gray-400 leading-relaxed">
                  Comprometimento com a qualidade, transparência nas negociações e 
                  dedicação total à satisfação dos nossos clientes.
                </p>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-orange-500/50 transition-all duration-300">
                <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Nossa Visão</h3>
                <p className="text-gray-400 leading-relaxed">
                  Ser referência em tecnologia móvel nas regiões PI, CE e MA, 
                  reconhecidos pela excelência e confiabilidade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Quem <span className="text-orange-500">Somos</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                A TopCell é especializada na venda de celulares, acessórios e assistência técnica. 
                Trabalhamos com as principais marcas do mercado, incluindo <strong className="text-white">iPhone</strong>, 
                <strong className="text-white"> Xiaomi</strong> e <strong className="text-white">Realme</strong>, 
                oferecendo produtos de qualidade com garantia e suporte especializado.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Nossa equipe é formada por profissionais qualificados e apaixonados por tecnologia, 
                prontos para oferecer o melhor atendimento e as melhores soluções para você.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-orange-500">3</div>
                <div className="text-gray-400 text-sm">Estados Atendidos</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-orange-500">18x</div>
                <div className="text-gray-400 text-sm">Parcelamento</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-orange-500">100%</div>
                <div className="text-gray-400 text-sm">Garantia</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-orange-500">+</div>
                <div className="text-gray-400 text-sm">Satisfação</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
              Nossos <span className="text-orange-500">Diferenciais</span>
            </h2>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Truck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Entrega nas Regiões PI, CE e MA</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Realizamos entregas com segurança e agilidade para Piauí, Ceará e Maranhão, 
                      levando tecnologia até você onde estiver.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Parcelamento em até 18x</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Facilitamos o acesso à tecnologia com parcelamento flexível, 
                      permitindo que você adquira seu smartphone dos sonhos de forma acessível.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Garantia de Qualidade</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Todos os nossos produtos passam por rigorosa inspeção e contam com garantia, 
                      garantindo sua tranquilidade e satisfação.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Atendimento Personalizado</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Nossa equipe está sempre pronta para atender você com dedicação, 
                      tirando dúvidas e oferecendo as melhores soluções.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-orange-500/10 to-amber-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Venha conhecer a TopCell!
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Entre em contato conosco e descubra como podemos ajudar você
            </p>
            <a
              href="https://wa.me/5586981018325"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50"
            >
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sobre;
