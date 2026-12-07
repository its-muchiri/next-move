import { SectionContainer } from "@/components/layout/containers";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animation/reveal";
import { PuzzleBoard } from "@/components/chess/puzzle-board";
import { puzzleOfTheWeek } from "@/data/puzzles";
import { resourcesPage } from "@/data/resources";

export function PuzzleSection() {
  return (
    <SectionContainer id="puzzle" tone="dark" className="scroll-mt-14" aria-labelledby="puzzle-title">
      <SectionHeading id="puzzle-title" eyebrow={resourcesPage.puzzle.eyebrow} title={resourcesPage.puzzle.title} />
      <Reveal className="mt-12">
        <PuzzleBoard puzzle={puzzleOfTheWeek} />
      </Reveal>
    </SectionContainer>
  );
}
