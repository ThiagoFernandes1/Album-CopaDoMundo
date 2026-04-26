'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { TEAMS, Player } from '@/data/teams';

interface CollectedSticker extends Player {
  collectionId: string;
  collectedAt: number;
  duplicate: number;
}

interface AlbumContextType {
  collectedStickers: CollectedSticker[];
  duplicateStickers: CollectedSticker[];
  openPack: () => CollectedSticker[];
  removeSticker: (collectionId: string) => void;
  getProgress: () => { collected: number; total: number; percentage: number };
}

const AlbumContext = createContext<AlbumContextType | undefined>(undefined);

export function AlbumProvider({ children }: { children: React.ReactNode }) {
  const [collectedStickers, setCollectedStickers] = useState<CollectedSticker[]>([]);
  const [duplicateStickers, setDuplicateStickers] = useState<CollectedSticker[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar dados do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('album-collection');
    if (saved) {
      const data = JSON.parse(saved);
      setCollectedStickers(data.collected || []);
      setDuplicateStickers(data.duplicates || []);
    }
    setIsLoading(false);
  }, []);

  // Salvar dados no localStorage sempre que mudar
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('album-collection', JSON.stringify({
        collected: collectedStickers,
        duplicates: duplicateStickers
      }));
    }
  }, [collectedStickers, duplicateStickers, isLoading]);

  const getAllPlayers = (): Player[] => {
    return TEAMS.flatMap(team =>
      team.players.map(player => ({
        ...player,
        teamId: team.id,
        teamName: team.name,
        teamColor: team.color
      } as Player & { teamId: number; teamName: string; teamColor: string }))
    );
  };

  const openPack = (): CollectedSticker[] => {
    const allPlayers = getAllPlayers();
    const newStickers: CollectedSticker[] = [];

    // Gerar 5 figurinhas aleatórias
    for (let i = 0; i < 5; i++) {
      const randomPlayer = allPlayers[Math.floor(Math.random() * allPlayers.length)];

      // Verificar se já tem essa figurinha
      const existing = collectedStickers.find(
        s => s.id === randomPlayer.id && s.id === randomPlayer.id
      );

      if (existing) {
        // É cópia - adicionar como duplicata
        const newDuplicate: CollectedSticker = {
          ...randomPlayer,
          collectionId: `${randomPlayer.id}-dup-${Date.now()}-${i}`,
          collectedAt: Date.now(),
          duplicate: existing.duplicate + 1
        };
        setDuplicateStickers(prev => [...prev, newDuplicate]);
        newStickers.push(newDuplicate);
      } else {
        // Nova figurinha
        const newSticker: CollectedSticker = {
          ...randomPlayer,
          collectionId: `${randomPlayer.id}-${Date.now()}-${i}`,
          collectedAt: Date.now(),
          duplicate: 0
        };
        setCollectedStickers(prev => [...prev, newSticker]);
        newStickers.push(newSticker);
      }
    }

    return newStickers;
  };

  const removeSticker = (collectionId: string) => {
    const sticker = collectedStickers.find(s => s.collectionId === collectionId) ||
      duplicateStickers.find(s => s.collectionId === collectionId);

    if (!sticker) return;

    if (sticker.duplicate > 0) {
      setDuplicateStickers(prev => prev.filter(s => s.collectionId !== collectionId));
    } else {
      setCollectedStickers(prev => prev.filter(s => s.collectionId !== collectionId));
    }
  };

  const getProgress = () => {
    const totalPlayers = TEAMS.reduce((sum, team) => sum + team.players.length, 0);
    const collected = collectedStickers.length;
    const percentage = Math.round((collected / totalPlayers) * 100);

    return { collected, total: totalPlayers, percentage };
  };

  return (
    <AlbumContext.Provider
      value={{
        collectedStickers,
        duplicateStickers,
        openPack,
        removeSticker,
        getProgress
      }}
    >
      {children}
    </AlbumContext.Provider>
  );
}

export function useAlbum() {
  const context = useContext(AlbumContext);
  if (context === undefined) {
    throw new Error('useAlbum must be used within AlbumProvider');
  }
  return context;
}
