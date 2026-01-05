"use client";
import { useState } from "react";
import { useBoardStore } from "../stores/board"; 
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TicTacToe() {  
  const { board, addPiece, resetBoard, winner } = useBoardStore();
  const [xTurn, setXTurn] = useState(true);
  const currentPlayer = xTurn;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold">Tic Tac Toe</h1>
          {winner ? (
            <p className="text-xl font-bold text-green-600">Player {winner} Wins!</p>
          ) : (
            <p> Player {xTurn ? "X" : "O"} Turn</p>
          )}

<Card className="p-8 shadow-xl">
        <div className="space-y-6">
          {/* Player indicators */}
          <div className="flex items-center justify-center gap-6">
            <div
              className={`flex items-center gap-3 rounded-xl px-6 py-3 transition-all ${
                currentPlayer === true && !winner ? "bg-primary scale-105 shadow-lg" : "bg-muted"
              }`}
            >
              <div
                className={`text-3xl font-bold ${
                  currentPlayer === false && !winner ? "text-primary-foreground" : "text-primary"
                }`}
              >
                X
              </div>
              <span
                className={`text-sm font-medium ${
                  currentPlayer === true && !winner ? "text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                Player 1
              </span>
            </div>

            <div
              className={`flex items-center gap-3 rounded-xl px-6 py-3 transition-all ${
                currentPlayer === false && !winner ? "bg-secondary scale-105 shadow-lg" : "bg-muted"
              }`}
            >
              <div
                className={`text-3xl font-bold ${
                  currentPlayer === true && !winner ? "text-secondary-foreground" : "text-secondary"
                }`}
              >
                O
              </div>
              <span
                className={`text-sm font-medium ${
                  currentPlayer === false && !winner ? "text-secondary-foreground" : "text-muted-foreground"
                }`}
              >
                Player 2
              </span>
            </div>
          </div>

          {/* Game board */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-sm mx-auto">
          {board.map((piece: string, index: number) => (
              <button 
                key={index}
                onClick={() => {
                  if (piece !== "" || winner) return;
                  
                  const currentPiece = xTurn ? "X" : "O";
                  addPiece(currentPiece, index);
                  setXTurn((prev) => !prev);
                }}
                className="border border-gray-300 p-4 text-center hover:bg-gray-100"
                disabled={piece !== "" || winner !== null}
              >
                {piece || ""}
              </button>
            ))}
          </div>

          {/* Game status */}
          {winner && (
            <div className="text-center space-y-4 animate-in fade-in zoom-in duration-300">
              <div className="text-2xl font-bold">
                {winner ? (
                  <span className={winner === "X" ? "text-primary" : "text-secondary"}>{winner} Wins! 🎉</span>
                ) : (
                  <span className="text-muted-foreground">{"It's a Draw!"}</span>
                )}
              </div>
              <Button onClick={() => {
                resetBoard();
                setXTurn(true);}
                } size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
                Play Again
              </Button>
            </div>
          )}
        </div>
      </Card>
        </div>
      </main>
    </div>
  );
}
