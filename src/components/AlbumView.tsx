'use client';

import React, { useState } from 'react';
import { useAlbum } from '@/contexts/AlbumContext';
import { StickerCard } from './StickerCard';
import { TEAMS } from '@/data/teams';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function AlbumView() {
  const { collectedStickers, duplicateStickers, removeSticker, getProgress } = useAlbum();
  const [expandedTeam, setExpandedTeam] = useState<number | null>(null);
  const [showDuplicates, setShowDuplicates] = useState(false);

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

  return (
    <div className="w-full">
      {/* Barra de progresso */}
      <div className="mb-8 bg-white rounded-lg shadow-md p-6">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">📖 Seu Álbum</h2>
          <div className="text-lg text-gray-700">
            <span className="font-bold text-purple-600">{progress.collected}</span>
            <span className="text-gray-500"> de </span>
            <span className="font-bold">{progress.total}</span>
            <span className="text-gray-500"> figurinhas</span>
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

        <div className="mt-2 flex gap-4 text-sm text-gray-600">
          <span>✅ {collectedStickers.length} coletadas</span>
          <span>⭐ {duplicateStickers.length} duplicadas</span>
        </div>
      </div>

      {/* Abas */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setShowDuplicates(false)}
          className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
            !showDuplicates
              ? 'bg-purple-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Figurinhas Coletadas ({collectedStickers.length})
        </button>
        <button
          onClick={() => setShowDuplicates(true)}
          className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
            showDuplicates
              ? 'bg-purple-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Duplicadas ({duplicateStickers.length})
        </button>
      </div>

      {!showDuplicates ? (
        // Visualização por time
        <div className="space-y-6">
          {TEAMS.map(team => {
            const teamStickers = collectedStickers.filter(
              s => TEAMS.find(t => t.players.some(p => p.id === s.id))?.id === team.id
            );

            return (
              <div key={team.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                {/* Header do time */}
                <button
                  onClick={() => setExpandedTeam(expandedTeam === team.id ? null : team.id)}
                  className="w-full p-4 flex items-center justify-between"
                  style={{ backgroundColor: team.color }}
                >
                  <div className="flex items-center gap-3 text-white">
                    <span className="text-3xl">{team.flag}</span>
                    <div className="text-left">
                      <h3 className="text-xl font-bold">{team.name}</h3>
                      <p className="text-sm opacity-90">
                        {teamStickers.length} de {team.players.length} figurinhas
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-white">
                    <div className="text-sm font-semibold">
                      {Math.round((teamStickers.length / team.players.length) * 100)}%
                    </div>
                    {expandedTeam === team.id ? (
                      <ChevronUp size={24} />
                    ) : (
                      <ChevronDown size={24} />
                    )}
                  </div>
                </button>

                {/* Conteúdo expandido */}
                {expandedTeam === team.id && (
                  <div className="p-6 bg-gray-50">
                    <div className="grid grid-cols-5 gap-4">
                      {team.players.map(player => {
                        const collectSticker = teamStickers.find(s => s.id === player.id);
                        if (!collectSticker) return null;

                        return (
                          <div key={player.id} className="flex justify-center">
                            <StickerCard
                              player={addTeamColors(collectSticker)}
                              isDuplicate={false}
                              onRemove={removeSticker}
                              collectionId={collectSticker.collectionId}
                            />
                          </div>
                        );
                      })}
                    </div>

                    {teamStickers.length === 0 && (
                      <div className="py-12 text-center text-gray-400">
                        <p className="text-lg">Nenhuma figurinha deste time ainda</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        // Visualização de duplicadas
        <div className="bg-white rounded-lg shadow-md p-6">
          {duplicateStickers.length > 0 ? (
            <div className="grid grid-cols-5 gap-4">
              {duplicateStickers.map(sticker => (
                <div key={sticker.collectionId} className="flex justify-center">
                  <StickerCard
                    player={addTeamColors(sticker)}
                    isDuplicate={true}
                    onRemove={removeSticker}
                    collectionId={sticker.collectionId}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400">
              <p className="text-lg">Nenhuma figurinha duplicada ainda 🎯</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
