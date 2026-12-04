import { MotionBoot } from "@/motion/MotionBoot";
import { PageTransition } from "@/components/layout/PageTransition";

/**
 * The reveal engine is mounted HERE, not in the root layout: the layout hydrates
 * before the page segment, and touching page DOM (SplitText, inline styles) before
 * the page hydrates causes a hydration mismatch that makes React discard it.
 * As the last child of the template, MotionBoot's effect runs after the page commits.
 * The template also re-mounts on every navigation, giving each page a clean motion scope.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PageTransition />
      <MotionBoot />
    </>
  );
}
