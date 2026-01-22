import { useEffect } from 'react';
import Header from '@/components/Header';
import GameBoard from '@/components/GameBoard';
import { useGameLogic } from '@/hooks/useGameLogic';
import '@/index.css';

function App() {
  const [state, actions] = useGameLogic();

  // Проверяем победу после каждого изменения matched
  useEffect(() => {
    actions.checkGameOver();
  }, [state.matched, actions]);

  return (
    <div className='app'>
      <Header
        moves={state.moves}
        onReset={actions.resetGame}
        gameOver={state.gameOver}
      />
      <GameBoard
        cards={state.cards}
        flipped={state.flipped}
        matched={state.matched}
        onCardClick={actions.handleCardClick}
      />
    </div>
  );
}

export default App;
