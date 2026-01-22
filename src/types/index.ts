export type Card = {
  id: number;
  src: string;
  alt: string;
};

export type GameState = {
  cards: Card[];
  flipped: number[];
  matched: number[];
  moves: number;
  gameOver: boolean;
};

export type GameActions = {
  handleCardClick: (cardId: number) => void;
  resetGame: () => void;
  checkGameOver: () => void;
};