import { useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";

export default function PlayRandomMoveEngine() {
  const [game, setGame] = useState(new Chess());

  function makeAMove(move) {
    var FEN = game.fen();
    console.log(FEN)
    //const gameCopy = { ...game };
    const gameCopy = new Chess(FEN)
    const result = gameCopy.move(move);
    setGame(gameCopy);
    return result; // null if the move was illegal, the move object if the move was legal
  }

  /*function makeRandomMove() {
    const possibleMoves = game.moves();
    if (game.game_over() || game.in_draw() || possibleMoves.length === 0) return; // exit if the game is over
    const randomIndex = Math.floor(Math.random() * possibleMoves.length);
    makeAMove(possibleMoves[randomIndex]);
  }*/

  //select a piece that could decay

  //values of each of the pieces
  var pieceValues = {
    "p" : 1, //pawn
    "n": 3, //bishop
    "b": 3, //bishop
    "r" : 5, //rook
    "q" : 9 //queen
  }

  //what pieces will decay to
  //queen -> rook -> bishop -> knight -> pawn -> king
  var decayPieces = {
    "p" : "k", //pawn
    "n": "p", //bishop
    "b": "n", //bishop
    "r" : "b", //rook
    "q" : "r" //queen
  }

  var names = {
    "k" : "king",
    "p" : "pawn", //pawn
    "n": "knight", //bishop
    "b": "bishop", //bishop
    "r" : "rook", //rook
    "q" : "queen" //queen
  }

  var avgGameMoves = 40; //average moves in chess game
  //https://chess.stackexchange.com/questions/2506/what-is-the-average-length-of-a-game-of-chess


  function selectPiece(chessInstance, piece, turn){
    var chance = pieceValues[piece]/avgGameMoves;
    var prob = Math.random(0, 1);
    if (prob<=chance){
        console.log(names[piece] + " has decayed into " + names[decayPieces[piece]]);
        console.log(turn);
        return changePiece(chessInstance, piece, turn);
    }
    return null;
  }

  /*function exists(piece){
    var rows = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    var cols = ['1', '2', '3', '4', '5', '6', '7', '8'];
    for(var row in rows){
        for(var col in cols){
            //console.log(row, col)
            //console.log(game.get(rows[row]+cols[col]));
            var current = game.get(rows[row]+cols[col]);
            if(current.type == piece && current.color == turn){
                return true;
            }
        }
    }
    return false;
  }*/

  //https://github.com/jhlywa/chess.js/issues/174
  // Decays a piece on a chess instance. Returns a NEW Chess instance with decay applied, or null if piece not found.
  function changePiece(chessInstance, piece, turn){
    var rows = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    var cols = ['1', '2', '3', '4', '5', '6', '7', '8'];

    for(var row in rows){
        for(var col in cols){
            var current = chessInstance.get(rows[row]+cols[col]);
            if(current && current.type == piece && current.color == turn){
                console.log(chessInstance.get(rows[row]+cols[col]));
                //found the piece, replace it
                chessInstance.remove(rows[row]+cols[col]);
                chessInstance.put({ type: decayPieces[piece], color: turn }, rows[row]+cols[col]);
                // Return a NEW Chess instance with the decayed state
                return new Chess(chessInstance.fen());
            }
        }
    }
    return null;
  }

  function onDrop(sourceSquare, targetSquare) {

    // Step 1: Clone the current game state and attempt the move on the COPY (no decay yet)
    const gameCopy = new Chess(game.fen());
    const move = gameCopy.move({
      from: sourceSquare,
      to: targetSquare,
    });

    // Step 2: If standard move fails, try with promotion (auto-promote to queen)
    let actualMove = move;
    if (move === null) {
      console.log("promotion move");
      actualMove = gameCopy.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q'
      });

      if (actualMove === null) {
        console.log("illegal move");
        return false;
      }
    }

    // Step 3: Move is legal — NOW apply decay to the game copy
    var currentCopy = gameCopy;

    var decayed = selectPiece(currentCopy, 'q', currentCopy.turn());
    if (decayed) currentCopy = decayed;

    decayed = selectPiece(currentCopy, 'r', currentCopy.turn());
    if (decayed) currentCopy = decayed;

    decayed = selectPiece(currentCopy, 'b', currentCopy.turn());
    if (decayed) currentCopy = decayed;

    decayed = selectPiece(currentCopy, 'n', currentCopy.turn());
    if (decayed) currentCopy = decayed;

    decayed = selectPiece(currentCopy, 'p', currentCopy.turn());
    if (decayed) currentCopy = decayed;

    // Step 4: Apply the final game state (move + any decayed pieces) to React state
    setGame(currentCopy);

    return true;
  }

  return <Chessboard position={game.fen()} onPieceDrop={onDrop} />;
}