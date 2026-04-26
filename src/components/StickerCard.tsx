import React from 'react';
import Image from 'next/image';
import { Player } from '@/data/teams';
import { Trash2 } from 'lucide-react';

interface StickerCardProps {
  player: Player & { teamId: number; teamName: string; teamColor: string };
  isDuplicate?: boolean;
  onRemove?: (collectionId: string) => void;
  collectionId?: string;
}

export function StickerCard({
  player,
  isDuplicate = false,
  onRemove,
  collectionId
}: StickerCardProps) {
  return (
    <div
      className="relative group"
      onMouseEnter={(e) => e.currentTarget.classList.add('z-10')}
      onMouseLeave={(e) => e.currentTarget.classList.remove('z-10')}
    >
      <div
        className="w-40 h-56 rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
        style={{
          border: `3px solid ${player.teamColor || '#000'}`,
          backgroundColor: '#f8f9fa'
        }}
      >
        {/* Cabeçalho com time */}
        <div
          className="p-2 text-white font-bold text-center text-sm"
          style={{ backgroundColor: player.teamColor || '#000' }}
        >
          {player.teamName}
        </div>

        {/* Conteúdo da figurinha */}
        <div className="flex flex-col items-center justify-center h-32 bg-gradient-to-b from-gray-100 to-gray-200 p-3 relative overflow-hidden">
          {/* Imagem do jogador */}
          {(player as any).image && (
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white">
              <Image
                src={(player as any).image}
                alt={player.name}
                width={80}
                height={80}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
          )}
          <div className="font-bold text-xs text-gray-700 text-center mt-2">
            {player.name}
          </div>
        </div>

        {/* Informações */}
        <div className="p-3 space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span>Posição:</span>
            <span className="text-blue-600">{player.position}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span>Número:</span>
            <span className="font-bold">{player.number}</span>
          </div>
          {isDuplicate && (
            <div className="mt-2 py-1 px-2 bg-yellow-200 text-yellow-800 text-xs font-bold rounded text-center">
              Duplicada ⭐
            </div>
          )}
        </div>
      </div>

      {/* Botão de remover - aparece ao passar o mouse */}
      {onRemove && collectionId && (
        <button
          onClick={() => onRemove(collectionId)}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 hover:bg-red-600 text-white p-2 rounded-full"
          title="Remover figurinha"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
}
