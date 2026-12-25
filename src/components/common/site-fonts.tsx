import { preload } from "react-dom";
import { asset } from "@/lib/paths";

type FontFace = { family: string; weight: string; file: string };

/** Weights used above the fold; the rest load when first needed. */
const PRELOAD_WEIGHTS = ["200 800", "400", "500", "600", "700", "800"];

/**
 * Declares a page's fonts and preloads them, so text does not re-wrap when the
 * web font arrives.
 */
export default function SiteFonts({ faces }: { faces: FontFace[] }) {
  for (const { family, weight, file } of faces) {
    if (family === "Manrope" && PRELOAD_WEIGHTS.includes(weight)) {
      preload(asset(file), { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
    }
  }

  const css = faces
    .map(
      ({ family, weight, file }) =>
        `@font-face{font-family:'${family}';src:url("${asset(file)}") format("woff2");font-weight:${weight};font-style:normal;font-display:swap}`,
    )
    .join("");

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
