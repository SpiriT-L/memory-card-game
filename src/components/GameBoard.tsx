import Card from '@/components/Card';
import type { Card as CardType } from '@/types';

type GameBoardProps = {
  cards: CardType[];
  flipped: number[];
  matched: number[];
  onCardClick: (cardId: number) => void;
};

const GameBoard: React.FC<GameBoardProps> = ({
  cards,
  flipped,
  matched,
  onCardClick,
}) => {
  return (
    <div className='game-board'>
      {cards.map(card => (
        <Card
          key={card.id}
          card={card}
          isFlipped={flipped.includes(card.id) || matched.includes(card.id)}
          onClick={() => onCardClick(card.id)}
        />
      ))}
    </div>
  );
};

export default GameBoard;
