"use client";
import { useState } from "react";
import { useBoardStore } from "../stores/board"; 
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {  
  const { board, addPiece, resetBoard, winner, isDraw } = useBoardStore();
  const [xTurn, setXTurn] = useState(true);
  const currentPlayer = xTurn;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold">Tic Tac Toe</h1>

        <Card className="p-8 shadow-xl">
        <div className="space-y-6">
          {/* Player indicators */}
          <div className="flex items-center justify-center gap-6">
            <div
              className={`flex items-center gap-3 rounded-xl px-6 py-3 transition-all ${
                currentPlayer === true && !winner && !isDraw ? "bg-primary scale-105 shadow-lg" : "bg-muted"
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
                currentPlayer === false && !winner && !isDraw ? "bg-secondary scale-105 shadow-lg" : "bg-muted"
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
                  if (piece !== "" || winner || isDraw) return;
                  
                  const currentPiece = xTurn ? "X" : "O";
                  addPiece(currentPiece, index);
                  setXTurn((prev) => !prev);
                }}
                className={`aspect-square flex items-center justify-center text-6xl font-bold rounded-xl transition-all hover:scale-105 active:scale-95 ${
                  piece === "X"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : piece === "O"
                      ? "bg-secondary text-secondary-foreground shadow-md"
                      : "bg-accent hover:bg-accent/80 text-accent-foreground"
                } ${!piece && !winner && !isDraw ? "cursor-pointer" : "cursor-not-allowed opacity-80"}
                disabled={piece !== "" || winner !== null || isDraw

                }`
              }
              >
                {piece || ""}
              </button>
            ))}
          </div>

          {/* Game status */}
          {(winner || isDraw) && (
            <div className="text-center space-y-4 animate-in fade-in zoom-in duration-300">
              <div className="text-2xl font-bold">
                {winner ? (
                  <span className={winner === "X" ? "text-primary" : "text-secondary"}>{winner} Wins! 🎉</span>
                ) : (
                  <span className="text-orange-600">It's a Draw! 🤝</span>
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
