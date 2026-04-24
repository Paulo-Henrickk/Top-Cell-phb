import React, { useState } from 'react';
import { Sparkles, Filter, ShoppingCart } from 'lucide-react';
import { products } from '../data/mockData';
import { useCart } from '../contexts/CartContext';

const Produtos = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'iPhone', name: 'iPhones' },
    { id: 'Xiaomi', name: 'Xiaomi' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-4 md:space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Nossos <span className="text-orange-500">Produtos</span>
            </h1>
            <p className="text-base md:text-xl text-gray-400 leading-relaxed">
              Smartphones de qualidade com garantia e condições especiais
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-4 md:py-8 bg-gradient-to-b from-black to-gray-900 sticky top-16 md:top-20 z-40 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 md:gap-4">
            <div className="flex items-center space-x-2 text-gray-400">
              <Filter className="w-4 h-4 md:w-5 md:h-5" />
              <span className="text-xs md:text-sm font-medium">Filtrar:</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 md:px-6 py-1.5 md:py-2 rounded-lg text-sm md:text-base font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg shadow-orange-500/30'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-xl md:rounded-2xl overflow-hidden hover:border-orange-500/50 transition-all duration-300 transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.condition && (
                    <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                      {product.condition}
                    </div>
                  )}
                </div>
                <div className="p-4 md:p-5 space-y-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-1 line-clamp-1">{product.name}</h3>
                    <p className="text-gray-400 text-xs md:text-sm line-clamp-2">{product.specs}</p>
                    {product.accessories && (
                      <div className="flex items-center space-x-1 mt-2 text-orange-500 text-xs">
                        <Sparkles className="w-3 h-3 flex-shrink-0" />
                        <span className="line-clamp-1">{product.accessoriesText}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="pt-3 border-t border-white/10 space-y-3">
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-2xl md:text-3xl font-bold text-orange-500">{product.price}</span>
                      <span className="text-gray-400 text-xs">à vista</span>
                    </div>
                    <p className="text-green-400 text-xs font-medium">✓ ou parcele em até 18x sem juros</p>
                  </div>

                  {/* Badges de conversão */}
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-full">🔒 Compra Segura</span>
                    <span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">🚚 Entrega Rápida</span>
                  </div>

                  {/* Botões de ação */}
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        addToCart(product);
                        const message = encodeURIComponent(
                          `Olá! Quero comprar:\n\n*${product.name}*\n${product.specs}\n\nPreço: ${product.price}\n\nPor favor, me envie mais informações! 😊`
                        );
                        window.open(`https://wa.me/5586981018325?text=${message}`, '_blank');
                      }}
                      className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-3 rounded-lg text-sm md:text-base font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/50"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                      <span>Comprar Agora</span>
                    </button>

                    <button
                      onClick={() => addToCart(product)}
                      className="flex items-center justify-center space-x-2 w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2.5 rounded-lg text-sm md:text-base font-semibold transition-all duration-300"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Adicionar ao Carrinho</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">Nenhum produto encontrado nesta categoria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-orange-500/10 to-amber-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-12">
            <div className="text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Condições <span className="text-orange-500">Especiais</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-orange-500">18x</div>
                  <div className="text-gray-400">Parcelamento sem juros</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-orange-500">100%</div>
                  <div className="text-gray-400">Garantia de qualidade</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-orange-500">PI/CE/MA</div>
                  <div className="text-gray-400">Entrega garantida</div>
                </div>
              </div>
              <a
                href="https://wa.me/5586981018325"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50 mt-6"
              >
                <span>Falar com Vendedor</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Produtos;
