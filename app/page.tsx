"use client";

import { useState } from "react";
import { Press_Start_2P } from "next/font/google";

type CellStatus = "empty" | "available" | "current" | "visited";

type Cell = {
  value: number | null;
  status: CellStatus;
};

const BOARD_SIZE = 10;

const MOVES = [
  [-3, 0],
  [3, 0],
  [0, -3],
  [0, 3],

  [-2, -2],
  [-2, 2],
  [2, -2],
  [2, 2],
];

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

export default function Home() {
  const [cells, setCells] = useState<Cell[]>(
    Array.from({ length: 100 }, () => ({
      value: null,
      status: "empty",
    }))
  );
  const [gameOver, setGameOver] = useState(false);
  const [deadCell, setDeadCell] = useState<number | null>(null);
  const [waveRadius, setWaveRadius] = useState(-1);

  function getIndex(row: number, col: number) {
    return row * BOARD_SIZE + col;
  }

  function getCoordinates(index: number) {
    return {
      row: Math.floor(index / BOARD_SIZE),
      col: index % BOARD_SIZE,
    };
  }

  function resetGame() {
    setCells(
      Array.from({ length: 100 }, () => ({
        value: null,
        status: "empty" as CellStatus,
      }))
    );

    setDeadCell(null);
    setWaveRadius(-1);
    setGameOver(false);
  }

  function startDeathAnimation(index: number) {
    setDeadCell(index);

    let radius = 0;

    const interval = setInterval(() => {
      setWaveRadius(radius);

      radius++;

      if (radius > BOARD_SIZE * 2) {
        clearInterval(interval);

        setTimeout(() => {
          setGameOver(true);
        }, 300);
      }
    }, 80);
  }

  function handleCellClick(index: number) {
    const clicked = cells[index];

    // Esiste già una casella corrente?
    const hasCurrent = cells.some(
      (cell) => cell.status === "current"
    );

    // Dopo la prima mossa puoi cliccare SOLO le caselle verdi
    if (hasCurrent && clicked.status !== "available") {
      return;
    }

    // Prima mossa puoi cliccare qualsiasi casella vuota
    if (!hasCurrent && clicked.status !== "empty") {
      return;
    }

    // Crea una copia della griglia e rimuove le vecchie caselle disponibili
    const newCells = cells.map((cell) => ({
      ...cell,
      status:
        cell.status === "visited" ? "visited" : "empty",
    }));

    // La casella corrente diventa visitata
    newCells.forEach((cell) => {
      if (cell.status === "current") {
        cell.status = "visited";
      }
    });

    // Calcola il prossimo numero
    const maxValue = Math.max(
      0,
      ...newCells.map((c) => c.value ?? 0)
    );

    // Imposta la nuova casella corrente
    newCells[index].value = maxValue + 1;
    newCells[index].status = "current";

    // Calcola le nuove mosse disponibili
    const { row, col } = getCoordinates(index);

    MOVES.forEach(([dr, dc]) => {
      const newRow = row + dr;
      const newCol = col + dc;

      // Fuori dalla griglia
      if (
        newRow < 0 ||
        newRow >= BOARD_SIZE ||
        newCol < 0 ||
        newCol >= BOARD_SIZE
      ) {
        return;
      }

      const destination = getIndex(newRow, newCol);

      // Puoi andare solo su caselle mai visitate
      if (newCells[destination].value === null) {
        newCells[destination].status = "available";
      }
    });

    // Controlla se esistono ancora mosse disponibili
    const hasAvailableMoves = newCells.some(
      (cell) => cell.status === "available"
    );

    setCells(newCells);

    if (!hasAvailableMoves) {
      startDeathAnimation(index);
      return;
    }
  }

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className={`${pressStart.className} mb-2 text-3xl`}>
        JUMP GAME
      </h1>

      <p className="mb-8 text-zinc-400">
        Clicca una casella per iniziare.
      </p>

      <div className="grid grid-cols-10 gap-3">
        {cells.map((cell, index) => {
          const { row: r2, col: c2 } = getCoordinates(index);

          const isWave =
            deadCell !== null &&
            (() => {
              const { row: r1, col: c1 } = getCoordinates(deadCell);

              const distance = Math.sqrt(
                (r1 - r2) * (r1 - r2) +
                (c1 - c2) * (c1 - c2)
              );

              return (
                distance >= waveRadius - 0.5 &&
                distance < waveRadius + 0.5
              );
            })();

          return (
            <div
              key={index}
              onClick={() => handleCellClick(index)}
              className={`flex aspect-square h-12 items-center justify-center rounded-lg border text-sm font-bold transition-all duration-150
        ${deadCell === index
                  ? "border-black bg-black text-white"
                  : deadCell !== null &&
                    (() => {
                      const { row: r1, col: c1 } = getCoordinates(deadCell);

                      const distance = Math.sqrt(
                        (r1 - r2) * (r1 - r2) +
                        (c1 - c2) * (c1 - c2)
                      );

                      if (
                        distance >= waveRadius - 0.5 &&
                        distance < waveRadius + 0.5
                      )
                        return "border-red-300 bg-red-600 text-white";

                      if (
                        distance >= waveRadius - 1.5 &&
                        distance < waveRadius - 0.5
                      )
                        return "border-red-400 bg-red-500 text-white";

                      if (
                        distance >= waveRadius - 2.5 &&
                        distance < waveRadius - 1.5
                      )
                        return "border-red-500 bg-red-400 text-white";

                      return null;
                    })()
                    ? (() => {
                      const { row: r1, col: c1 } = getCoordinates(deadCell!);

                      const distance = Math.sqrt(
                        (r1 - r2) * (r1 - r2) +
                        (c1 - c2) * (c1 - c2)
                      );

                      if (
                        distance >= waveRadius - 0.5 &&
                        distance < waveRadius + 0.5
                      )
                        return "border-red-300 bg-red-600 text-white";

                      if (
                        distance >= waveRadius - 1.5 &&
                        distance < waveRadius - 0.5
                      )
                        return "border-red-400 bg-red-500 text-white";

                      return "border-red-500 bg-red-400 text-white";
                    })()
                    : cell.status === "current"
                      ? "border-blue-400 bg-blue-600 text-white"
                      : cell.status === "visited"
                        ? "border-red-400 bg-red-600 text-white"
                        : cell.status === "available"
                          ? "cursor-pointer border-green-400 bg-green-600 text-white hover:scale-105"
                          : "border-zinc-700 bg-zinc-900"
                }
      `}
            >
              {deadCell === index ? (
                <span className="flex h-full w-full items-center justify-center text-4xl">
                  💀
                </span>
              ) : (
                cell.value
              )}
            </div>
          );
        })}
      </div>
      {gameOver && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="flex w-96 flex-col items-center rounded-xl bg-zinc-900 p-8 shadow-2xl">
            <h2 className="mb-3 text-4xl font-bold text-red-500">
              GAME OVER
            </h2>

            <p className="mb-8 text-zinc-300">
              Hai raggiunto{" "}
              <span className="font-bold text-white">
                {Math.max(...cells.map((c) => c.value ?? 0))}
              </span>{" "}
              caselle.
            </p>

            <button
              onClick={resetGame}
              className="w-full rounded-lg bg-yellow-400 py-3 font-bold text-black transition hover:bg-yellow-300"
            >
              Riprova
            </button>
          </div>
        </div>
      )}
    </main>
  );
}