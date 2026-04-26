'use client';

import React, { useState } from 'react';
import { useAlbum } from '@/contexts/AlbumContext';
import { StickerCard } from './StickerCard';
import { ChevronDown } from 'lucide-react';

export function PackOpener() {
  const { openPack } = useAlbum();
  const [isOpening, setIsOpening] = useState(false);
  const [openedStickers, setOpenedStickers] = useState<any[]>([]);
  const [showStickers, setShowStickers] = useState(false);

  const handleOpenPack = async () => {
    setIsOpening(true);
    setOpenedStickers([]);
    setShowStickers(false);

    // Simular a animação de abrir
    await new Promise(resolve => setTimeout(resolve, 800));

    const stickers = openPack();
    setOpenedStickers(stickers);

    // Mostrar as figurinhas após animação
    await new Promise(resolve => setTimeout(resolve, 300));
    setShowStickers(true);
    
    setIsOpening(false);
  };

  const handleNewPack = () => {
    setShowStickers(false);
    setOpenedStickers([]);
  };

  return (
    <div className="w-full">
      <div className="flex flex-col items-center justify-center py-8">
        {/* Área de abertura de pacote */}
        <div className="mb-8">
          <button
            onClick={handleOpenPack}
            disabled={isOpening}
            className="relative group"
          >
            <div
              className={`w-48 h-64 rounded-xl shadow-2xl flex flex-col items-center justify-center cursor-pointer transform transition-all duration-300 ${
                isOpening
                  ? 'scale-95 opacity-50 rotate-12'
                  : 'hover:scale-105 hover:shadow-3xl'
              } ${!isOpening ? 'hover:rotate-2' : ''}`}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              {/* Pacote fechado */}
              {!showStickers && !isOpening && (
                <>
                  <div className="text-6xl mb-4">📦</div>
                  <div className="text-white font-bold text-center">
                    <div className="text-2xl mb-2">PACOTE</div>
                    <div className="text-sm opacity-90">5 Figurinhas</div>
                  </div>
                  <div className="mt-6 animate-bounce">
                    <ChevronDown className="text-white" size={24} />
                  </div>
                </>
              )}

              {/* Pacote abrindo */}
              {isOpening && (
                <div className="text-center">
                  <div className="text-6xl mb-2 animate-bounce">✨</div>
                  <div className="text-white font-bold">Abrindo...</div>
                  <div className="mt-4 flex gap-1 justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-100"></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-200"></div>
                  </div>
                </div>
              )}
            </div>
          </button>

          {isOpening && (
            <div className="mt-4 text-center text-purple-600 font-semibold animate-pulse">
              Abrindo pacote...
            </div>
          )}
        </div>

        {/* Grid de figurinhas abertas */}
        {showStickers && openedStickers.length > 0 && (
          <div className="w-full mt-8">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-center mb-8 text-purple-900">
                🎉 Você conseguiu 5 figurinhas!
              </h2>

              <div className="grid grid-cols-5 gap-4 mb-8">
                {openedStickers.map((sticker, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-500 ${
                      showStickers
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-50'
                    }`}
                    style={{
                      transitionDelay: `${index * 100}ms`
                    }}
                  >
                    <div className="flex justify-center">
                      <StickerCard
                        player={sticker}
                        isDuplicate={sticker.duplicate > 0}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-4">
                <button
                  onClick={handleNewPack}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors"
                >
                  Abrir Outro Pacote
                </button>
                <button
                  onClick={handleNewPack}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors"
                >
                  Ver Álbum
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
