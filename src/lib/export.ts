import { toPng } from "html-to-image";

export function fileSlug(title: string) {
  const s = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `${s || "my-bingo"}-card.png`;
}

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
export const settle = async () => {
  await nextFrame();
  await nextFrame();
};

/** Render the card node to a PNG and trigger a download. */
export async function downloadCardPng(node: HTMLElement, filename: string, pixelRatio = 2) {
  await document.fonts.ready;
  const options = {
    pixelRatio,
    width: node.offsetWidth,
    height: node.offsetHeight,
    // editing-only chrome (selection rings etc.) is tagged data-export-hide
    filter: (n: Node) => !(n instanceof HTMLElement && n.dataset.exportHide !== undefined),
  };
  // Safari draws fonts/images only on the second pass, so warm it up first.
  if (/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) {
    await toPng(node, options);
  }
  const url = await toPng(node, options);
  const a = document.createElement("a");
  a.download = filename;
  a.href = url;
  a.click();
}
