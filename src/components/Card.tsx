import type { Card } from '@/types';

type CardProps = {
  card: Card;
  isFlipped: boolean;
  onClick: () => void;
};

const CardComponent: React.FC<CardProps> = ({ card, isFlipped, onClick }) => {
  return (
    <div className={`card ${isFlipped ? 'flipped' : ''}`} onClick={onClick}>
      {isFlipped ? (
        <img src={card.src} alt={card.alt} />
      ) : (
        <div className='back'>?</div>
      )}
    </div>
  );
};

export { CardComponent as Card };
export default CardComponent;
