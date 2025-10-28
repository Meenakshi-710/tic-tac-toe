import { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [player, setPlayer] = useState("X");
  const [winner, setWinner] = useState("");

  function handleClick(index: number) {
    if (board[index] !== "" || winner !== "") {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = player;
    setBoard(newBoard);

    if (checkWinner(newBoard)) {
      setWinner(player);
    } else if (!newBoard.includes("")) {
      setWinner("draw");
    } else {
      setPlayer(player === "X" ? "O" : "X");
    }
  }

  function checkWinner(b: string[]) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b1, c] = lines[i];
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        return true;
      }
    }
    return false;
  }

  function restartGame() {
    setBoard(["", "", "", "", "", "", "", "", ""]);
    setPlayer("X");
    setWinner("");
  }

  return (
    <div className="container">
      <h2>Cross and Zero Game</h2>

      <div className="board">
        {board.map((value, index) => (
          <div key={index} className="box" onClick={() => handleClick(index)}>
            {value}
          </div>
        ))}
      </div>

      {winner !== "" ? (
        <p className="message">
          {winner === "draw" ? "It's a Draw" : `Player ${winner} Wins`}
        </p>
      ) : (
        <p className="message">Player {player}'s Turn</p>
      )}

      <button onClick={restartGame}>Restart Game</button>
    </div>
  );
}

export default App;
