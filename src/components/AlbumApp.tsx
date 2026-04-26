'use client';

import React, { useState } from 'react';
import { PackOpener } from './PackOpener';
import { AlbumBookPages } from './AlbumBookPages';
import { Book, Package } from 'lucide-react';

export function AlbumApp() {
  const [view, setView] = useState<'pack' | 'album'>('pack');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            🏆 Álbum Copa do Mundo 2026
          </h1>
          <p className="text-gray-600">Coleção de figurinhas - Abra pacotes e complete seu álbum!</p>
        </div>

        {/* Abas de navegação */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setView('pack')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all transform hover:scale-105 ${
              view === 'pack'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                : 'bg-white text-gray-700 shadow hover:shadow-md'
            }`}
          >
            <Package size={20} />
            Abrir Pacotes
          </button>
          <button
            onClick={() => setView('album')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all transform hover:scale-105 ${
              view === 'album'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                : 'bg-white text-gray-700 shadow hover:shadow-md'
            }`}
          >
            <Book size={20} />
            Ver Álbum
          </button>
        </div>

        {/* Conteúdo */}
        <div className="max-w-7xl mx-auto">
          {view === 'pack' ? <PackOpener /> : <AlbumBookPages />}
        </div>
      </div>
    </div>
  );
}
