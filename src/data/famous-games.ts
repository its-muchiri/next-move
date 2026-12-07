import type { SanMove } from "@/types/chess";

export type FamousGame = {
  id: string;
  nickname: string;
  white: string;
  black: string;
  event: string;
  year: number;
  /** Full game in SAN from the initial position. */
  moves: SanMove[];
  /** Ply (half-move index) where the hero replay starts. The final moves are replayed from here. */
  startPly: number;
  /** One-line description of the finish (plain language). */
  finish: string;
};

/**
 * Real games for the homepage replay. All are pre-1925 classics whose moves are
 * public record. `npm run verify:chess` replays each one with chess.js and
 * fails unless every move is legal and the game ends in checkmate.
 */
export const famousGames: FamousGame[] = [
  {
    id: "immortal",
    nickname: "The Immortal Game",
    white: "Adolf Anderssen",
    black: "Lionel Kieseritzky",
    event: "London",
    year: 1851,
    moves: "e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#".split(" "),
    startPly: 32,
    finish: "White gives up both rooks and the queen, then mates with the minor pieces.",
  },
  {
    id: "opera",
    nickname: "The Opera Game",
    white: "Paul Morphy",
    black: "Duke Karl & Count Isouard",
    event: "Paris",
    year: 1858,
    moves: "e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#".split(" "),
    startPly: 18,
    finish: "Rapid development wins: a queen sacrifice and a rook mate on the back rank.",
  },
  {
    id: "evergreen",
    nickname: "The Evergreen Game",
    white: "Adolf Anderssen",
    black: "Jean Dufresne",
    event: "Berlin",
    year: 1852,
    moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#".split(" "),
    startPly: 34,
    finish: "A queen sacrifice on d7 opens a double check and a bishop mate.",
  },
  {
    id: "king-hunt",
    nickname: "The King Hunt",
    white: "Edward Lasker",
    black: "George Alan Thomas",
    event: "London",
    year: 1912,
    moves: "d4 e6 Nf3 f5 Nc3 Nf6 Bg5 Be7 Bxf6 Bxf6 e4 fxe4 Nxe4 b6 Ne5 O-O Bd3 Bb7 Qh5 Qe7 Qxh7+ Kxh7 Nxf6+ Kh6 Neg4+ Kg5 h4+ Kf4 g3+ Kf3 Be2+ Kg2 Rh2+ Kg1 Kd2#".split(" "),
    startPly: 19,
    finish: "A queen sacrifice drags the black king across the board to be mated on g1.",
  },
  {
    id: "reti-tartakower",
    nickname: "Réti's Miniature",
    white: "Richard Réti",
    black: "Savielly Tartakower",
    event: "Vienna",
    year: 1910,
    moves: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O Nxe4 Qd8+ Kxd8 Bg5+ Kc7 Bd8#".split(" "),
    startPly: 10,
    finish: "Queen sacrifice, double check, and mate in eleven moves.",
  },
];
