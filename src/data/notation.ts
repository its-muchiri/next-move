import type { SanMove } from "@/types/chess";

/** Sicilian Najdorf, English Attack-style main line — used by the notation ticker. */
export const najdorfLine: { label: string; moves: SanMove[] } = {
  label: "Sicilian Defence, Najdorf Variation",
  moves: [
    "e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6",
    "Be3", "e6", "f3", "b5", "Qd2", "Nbd7", "g4", "h6", "O-O-O", "Bb7",
  ],
};

export const queensGambitLine: { label: string; moves: SanMove[] } = {
  label: "Queen's Gambit Declined",
  moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O", "Nf3", "Nbd7", "Rc1", "c6"],
};

export const ruyLopezLine: { label: string; moves: SanMove[] } = {
  label: "Ruy Lopez, Closed Variation",
  moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "d6", "c3", "O-O", "h3", "Nb8"],
};

export const nimzoIndianLine: { label: string; moves: SanMove[] } = {
  label: "Nimzo-Indian Defence, Classical Variation",
  moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "Qc2", "O-O", "a3", "Bxc3+", "Qxc3", "b6", "Bg5", "Bb7", "e3", "d6"],
};
