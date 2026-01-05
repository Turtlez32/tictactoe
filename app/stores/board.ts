import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type BoardState = {
  board: [string,string,string,string,string,string,string,string,string];
  winner: string | null;
  isDraw: boolean;
  addPiece: (piece: string, index: number) => void;
  setBoard: (board: [string,string,string,string,string,string,string,string,string]) => void;
  resetBoard: () => void;
  checkWinner: () => string | null;
  checkDraw: () => boolean;
};

// Helper function to check for a winner
const checkWinner = (board: [string,string,string,string,string,string,string,string,string]): string | null => {
  const lines = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal top-left to bottom-right
    [2, 4, 6], // diagonal top-right to bottom-left
  ];

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
};

// Helper function to check for a draw (board is full and no winner)
const checkDraw = (board: [string,string,string,string,string,string,string,string,string]): boolean => {
  const winner = checkWinner(board);
  const isFull = board.every(cell => cell !== "");
  return isFull && winner === null;
};

export const useBoardStore = create<BoardState>()(
  devtools(
    persist((set, get) => ({
      board: ["","","","","","","","",""],
      winner: null,
      isDraw: false,
     setBoard: (board) => {
        const winner = checkWinner(board);
        const isDraw = checkDraw(board);
        set({ board, winner, isDraw });
      },
     addPiece: (piece: string, index: number) => set((state) => {
        const newBoard = [...state.board] as [string,string,string,string,string,string,string,string,string];
        newBoard[index] = piece;
        const winner = checkWinner(newBoard);
        const isDraw = checkDraw(newBoard);
        return { board: newBoard, winner, isDraw };
     }),
     resetBoard: () => set({ board: ["","","","","","","","",""], winner: null, isDraw: false }),
     checkWinner: () => checkWinner(get().board),
     checkDraw: () => checkDraw(get().board),
    }), { name: "board" })
  )
);