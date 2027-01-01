import { useState } from "react";
import { Chess } from "chess.js"; 
import { Chessboard } from "react-chessboard";

const movesList = []; 
var piece; 

export default function PlayRandomMoveEngine() {
  const [game, setGame] = useState(new Chess('rnbqkbnr/8/8/PPPPPPPP/PPPPPPPP/8/8/3qq3 w KQkq - 0 1'));

  function getMoveOptions(movesList, piece) {
    var allMoves = game.moves();
    if (movesList.length === 0) {
      return allMoves; 
    }
    var prevMove = movesList[movesList.length - 1];
    var letter = prevMove[0];
    var number = prevMove[1];
    const validMoves = []; 
    allMoves.forEach(function(move) {
      if (move.includes(letter) || move.includes(number)) {
        validMoves.push(move); 
      }
    });
    return validMoves;
  }

  function makeAMove(move) {
    var moveOptions = getMoveOptions(movesList);
    var FEN = game.fen();
    const gameCopy = new Chess(FEN);
    const result = gameCopy.move(move);
    setGame(gameCopy);
    return result; 
  }


  function onDropX(sourceSquare, targetSquare) {
    onDrop(sourceSquare, targetSquare);
    getMoveOptions(movesList, piece);
  }

  function onDrop(sourceSquare, targetSquare) {
    piece = game.get(sourceSquare).type;
    const move = makeAMove({
      from: sourceSquare,
      to: targetSquare,
    });

    if (move === null) {
      const move = makeAMove({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q' 
      });

      // If the move is illegal, log the reason
      game.isCheckmate = () => false;
      game.inCheck = () => false;
      game.isInsufficientMaterial = () => false;
      game.isDraw = () => false;
      game.isGameOver = () => false;
      if (move === null) {
        // Get the current game state
        const moves = game.moves();
        const inCheck = game.inCheck();
        const inCheckmate = game.isCheckmate();
        const inStalemate = game.isDraw();
        const insufficientMaterial = game.isInsufficientMaterial();
        const gameOver = game.isGameOver();

        // Log the current game state for debugging
        console.log(game.fen())
        console.log(`Move from ${sourceSquare} to ${targetSquare} is invalid.`);
        console.log(`Valid moves: ${moves.length > 0 ? moves.join(', ') : 'none'}`);
        
        // Log specific reasons
        if (inCheck) {
            console.log("Reason: In check.");
        }
        if (inCheckmate) {
            console.log("Reason: Checkmate.");
        }
        if (inStalemate) {
            console.log("Reason: Stalemate.");
        }
        if (insufficientMaterial) {
            console.log("Reason: Insufficient material.");
        }
        if (gameOver) {
            console.log("Reason: Game Over.");
        }
        
        return; // Exit the function if the move is invalid
    }
    }

    movesList.push(targetSquare); 
    return true;
  }

  return <Chessboard position={game.fen()} onPieceDrop={onDropX}/>;
}
