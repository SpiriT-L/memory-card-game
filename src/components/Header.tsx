
type HeaderProps = {
  moves: number;
  onReset: () => void;
  gameOver: boolean;
};

const Header: React.FC<HeaderProps> = ({ moves, onReset, gameOver }) => {
  return (
    <header className="game-header">
      <h1>Memory Card Game</h1>
      <p>Ходы: {moves}</p>
      {gameOver && <p className="win">Победа!</p>}
      <button onClick={onReset}>Новая игра</button>
    </header>
  );
};

export default Header;
