'use client';

import React, { useState } from 'react';
import { useAlbum } from '@/contexts/AlbumContext';
import { StickerCard } from './StickerCard';
import { TEAMS } from '@/data/teams';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BookPageStickers {
  leftTeamId: number | null;
  rightTeamId: number | null;
}

export function AlbumBookPages() {
  const { collectedStickers, removeSticker, getProgress } = useAlbum();
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const progress = getProgress();

  const addTeamColors = (player: any) => {
    const team = TEAMS.find(t => t.players.some(p => p.id === player.id));
    return {
      ...player,
      teamId: team?.id || 0,
      teamName: team?.name || '',
      teamColor: team?.color || '#000'
    };
  };

  // Organizar times em páginas (2 times por página = 1 spread)
  const teamPages: BookPageStickers[] = [];
  for (let i = 0; i < TEAMS.length; i += 2) {
    teamPages.push({
      leftTeamId: TEAMS[i].id,
      rightTeamId: i + 1 < TEAMS.length ? TEAMS[i + 1].id : null,
    });
  }

  const getTeamStickers = (teamId: number) => {
    return collectedStickers.filter(
      s => TEAMS.find(t => t.players.some(p => p.id === s.id))?.id === teamId
    );
  };

  const handleNextPage = () => {
    if (currentPage < teamPages.length - 1) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  const currentSpread = teamPages[currentPage];
  const leftTeam = currentSpread.leftTeamId ? TEAMS.find(t => t.id === currentSpread.leftTeamId) : null;
  const rightTeam = currentSpread.rightTeamId ? TEAMS.find(t => t.id === currentSpread.rightTeamId) : null;

  const leftStickers = leftTeam ? getTeamStickers(leftTeam.id) : [];
  const rightStickers = rightTeam ? getTeamStickers(rightTeam.id) : [];

  return (
    <div className="w-full">
      {/* Cabeçalho */}
      <div className="mb-8 bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            📖 Seu Álbum
          </h2>
          <div className="text-right">
            <div className="text-lg text-gray-700">
              <span className="font-bold text-purple-600">{progress.collected}</span>
              <span className="text-gray-500"> / </span>
              <span className="font-bold">{progress.total}</span>
            </div>
            <div className="text-sm text-gray-500">
              {progress.percentage}% Completo
            </div>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-500 flex items-center justify-end pr-3"
            style={{ width: `${progress.percentage}%` }}
          >
            {progress.percentage > 5 && (
              <span className="text-white text-xs font-bold">{progress.percentage}%</span>
            )}
          </div>
        </div>
      </div>

      {/* Livro - Layout de páginas */}
      <div className="relative bg-gradient-to-b from-amber-50 to-orange-50 rounded-lg shadow-2xl p-8 mb-8">
        {/* Sombra do livro fechado */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 rounded-lg pointer-events-none"></div>

        {/* Páginas do Livro */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          {/* Página Esquerda */}
          <div
            className={`transition-all duration-300 ${isFlipping ? 'opacity-50 translate-x-2' : 'opacity-100'}`}
          >
            <div className="bg-white rounded-lg p-6 shadow-lg min-h-96">
              {leftTeam ? (
                <div>
                  {/* Cabeçalho da página */}
                  <div
                    className="p-4 rounded-lg text-white text-center mb-6"
                    style={{ backgroundColor: leftTeam.color }}
                  >
                    <h3 className="text-2xl font-bold">{leftTeam.flag} {leftTeam.name}</h3>
                    <p className="text-sm opacity-90">
                      {leftStickers.length} / {leftTeam.players.length} figurinhas
                    </p>
                  </div>

                  {/* Grid de figurinhas */}
                  <div className="grid grid-cols-2 gap-3">
                    {leftTeam.players.map(player => {
                      const collectSticker = leftStickers.find(s => s.id === player.id);
                      if (!collectSticker) {
                        return (
                          <div
                            key={player.id}
                            className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400"
                          >
                            <div className="text-center text-xs">
                              <div className="text-xl mb-1">?</div>
                              <div>Vazio</div>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div key={player.id} className="flex justify-center">
                          <div className="w-full" style={{ transform: 'scale(0.6)', transformOrigin: 'center' }}>
                            <StickerCard
                              player={addTeamColors(collectSticker)}
                              isDuplicate={false}
                              onRemove={removeSticker}
                              collectionId={collectSticker.collectionId}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="h-96 flex items-center justify-center text-gray-400">
                  <p>Fim do álbum</p>
                </div>
              )}
            </div>
          </div>

          {/* Página Direita */}
          <div
            className={`transition-all duration-300 ${isFlipping ? 'opacity-50 -translate-x-2' : 'opacity-100'}`}
          >
            <div className="bg-white rounded-lg p-6 shadow-lg min-h-96">
              {rightTeam ? (
                <div>
                  {/* Cabeçalho da página */}
                  <div
                    className="p-4 rounded-lg text-white text-center mb-6"
                    style={{ backgroundColor: rightTeam.color }}
                  >
                    <h3 className="text-2xl font-bold">{rightTeam.flag} {rightTeam.name}</h3>
                    <p className="text-sm opacity-90">
                      {rightStickers.length} / {rightTeam.players.length} figurinhas
                    </p>
                  </div>

                  {/* Grid de figurinhas */}
                  <div className="grid grid-cols-2 gap-3">
                    {rightTeam.players.map(player => {
                      const collectSticker = rightStickers.find(s => s.id === player.id);
                      if (!collectSticker) {
                        return (
                          <div
                            key={player.id}
                            className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400"
                          >
                            <div className="text-center text-xs">
                              <div className="text-xl mb-1">?</div>
                              <div>Vazio</div>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div key={player.id} className="flex justify-center">
                          <div className="w-full" style={{ transform: 'scale(0.6)', transformOrigin: 'center' }}>
                            <StickerCard
                              player={addTeamColors(collectSticker)}
                              isDuplicate={false}
                              onRemove={removeSticker}
                              collectionId={collectSticker.collectionId}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="h-96 flex items-center justify-center text-gray-400">
                  <p>Fim do álbum</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Lombada (spine) do livro */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-300 to-amber-600 transform -translate-x-1/2 shadow-lg"></div>
      </div>

      {/* Navegação */}
      <div className="flex items-center justify-between mt-8">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 0}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-colors"
        >
          <ChevronLeft size={20} />
          Página Anterior
        </button>

        <div className="text-center">
          <p className="text-gray-700 font-semibold">
            Spread {currentPage + 1} de {teamPages.length}
          </p>
          <p className="text-sm text-gray-500">
            {leftTeam?.name}
            {rightTeam ? ` & ${rightTeam.name}` : ''}
          </p>
        </div>

        <button
          onClick={handleNextPage}
          disabled={currentPage === teamPages.length - 1}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-colors"
        >
          Próxima Página
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
