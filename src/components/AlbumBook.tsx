'use client';

import React, { useState } from 'react';
import { TEAMS } from '@/data/teams';

interface AlbumBookProps {
  isOpen: boolean;
  onOpen: () => void;
  children?: React.ReactNode;
}

export function AlbumBook({ isOpen, onOpen }: AlbumBookProps) {
  const [rotation, setRotation] = useState(0);

  const handleClick = () => {
    if (!isOpen) {
      onOpen();
      setRotation(180);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-8">
      <div className="perspective" style={{ perspective: '1200px', height: '600px', width: '900px' }}>
        {/* Livro */}
        <div
          className="relative w-full h-full transition-transform duration-700"
          style={{
            transformStyle: 'preserve-3d',
            transform: isOpen ? 'rotateY(0deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Capa do Livro */}
          <div
            className="absolute w-1/2 h-full bg-gradient-to-br from-purple-600 to-pink-600 shadow-2xl flex flex-col items-center justify-center cursor-pointer hover:shadow-3xl transition-shadow rounded-r-3xl overflow-hidden"
            onClick={handleClick}
            style={{
              left: 0,
              transformStyle: 'preserve-3d',
              transform: isOpen ? 'rotateY(-150deg)' : 'rotateY(0deg)',
              transformOrigin: 'right center',
              transition: 'transform 700ms ease-out',
            }}
          >
            {/* Decoração da Capa */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-4 right-4 text-6xl">🏆</div>
              <div className="absolute bottom-4 left-4 text-6xl">⚽</div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="text-5xl font-bold text-white mb-4">ÁLBUM</div>
                <div className="text-3xl text-white mb-6">COPA 2026</div>
                <div className="text-2xl">🌍 🏅</div>
              </div>
            </div>

            {/* Lombada */}
            <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-purple-800 to-purple-600"></div>
          </div>

          {/* Verso da Capa */}
          <div
            className="absolute w-1/2 h-full bg-white shadow-2xl flex items-center justify-center rounded-l-3xl overflow-hidden"
            style={{
              right: 0,
              transformStyle: 'preserve-3d',
              transform: isOpen ? 'rotateY(0deg)' : 'rotateY(180deg)',
              transformOrigin: 'left center',
              transition: 'transform 700ms ease-out',
            }}
          >
            <div className="text-center p-8">
              <h1 className="text-4xl font-bold text-purple-900 mb-4">Copa do Mundo 2026</h1>
              <p className="text-gray-600 mb-8 text-lg">
                Coleção Completa de Figurinhas
              </p>
              {!isOpen && (
                <div className="text-center">
                  <p className="text-gray-500 mb-4">Clique na capa para abrir</p>
                  <div className="animate-bounce">
                    <div className="text-4xl">📖</div>
                  </div>
                </div>
              )}
              {isOpen && (
                <div className="space-y-4 text-left">
                  <div className="flex gap-8 justify-center text-center">
                    <div>
                      <div className="text-3xl font-bold text-purple-600">8</div>
                      <p className="text-gray-600">Países</p>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-pink-600">64</div>
                      <p className="text-gray-600">Figurinhas</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
