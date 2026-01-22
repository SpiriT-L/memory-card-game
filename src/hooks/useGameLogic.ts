import { useState, useCallback } from 'react';
import { getCards } from '@/data/cards';
import { type GameState, type GameActions, type Card } from '@/types';

export const useGameLogic = (): [GameState, GameActions] => {
  const [cards, setCards] = useState<Card[]>(getCards());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);

  const handleCardClick = useCallback((cardId: number) => {
    if (
      flipped.length < 2 &&
      !flipped.includes(cardId) &&
      !matched.includes(cardId)
    ) {
      setFlipped((prev) => [...prev, cardId]);

      if (flipped.length === 2) {
        const [first, second] = flipped;
        const firstCard = cards.find((c) => c.id === first);
        const secondCard = cards.find((c) => c.id === second);

        if (firstCard?.src === secondCard?.src) {
          setMatched((prev) => [...prev, first, second]);
          setFlipped([]);
        } else {
          setTimeout(() => setFlipped([]), 1000);
        }

        setMoves((m) => m + 1);
      }
    }
  }, [flipped, matched, cards]);

  const resetGame = () => {
    setCards(getCards());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameOver(false);
  };

  const checkGameOver = () => {
    if (matched.length === cards.length) {
      setGameOver(true);
    }
  };

  const state: GameState = { cards, flipped, matched, moves, gameOver };
  const actions: GameActions = { handleCardClick, resetGame, checkGameOver };

  return [state, actions];
};
