/**
 * Compute the pixel coordinates of a caret position inside a <textarea> by
 * mirroring its content and styles into a hidden div. Adapted from the
 * well-known "textarea-caret-position" technique.
 */

const MIRRORED_PROPS = [
  "boxSizing",
  "width",
  "height",
  "overflowX",
  "overflowY",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "fontStretch",
  "fontSize",
  "fontSizeAdjust",
  "lineHeight",
  "fontFamily",
  "direction",
  "textAlign",
  "textTransform",
  "textIndent",
  "textDecoration",
  "letterSpacing",
  "wordSpacing",
  "tabSize",
  "whiteSpace",
] as const;

export interface CaretCoordinates {
  top: number;
  left: number;
  height: number;
}

export function getCaretCoordinates(
  element: HTMLTextAreaElement,
  position: number,
): CaretCoordinates {
  const doc = document;
  const div = doc.createElement("div");
  doc.body.appendChild(div);

  const style = div.style;
  const computed = getComputedStyle(element);

  style.position = "absolute";
  style.visibility = "hidden";
  style.whiteSpace = "pre-wrap";
  style.wordWrap = "break-word";

  for (const prop of MIRRORED_PROPS) {
    style[prop as unknown as number] = computed[prop as unknown as number];
  }

  div.textContent = element.value.slice(0, position);

  const span = doc.createElement("span");
  // A non-empty span so it takes up the caret's line box.
  span.textContent = element.value.slice(position) || ".";
  div.appendChild(span);

  const coordinates: CaretCoordinates = {
    top: span.offsetTop + parseInt(computed.borderTopWidth, 10),
    left: span.offsetLeft + parseInt(computed.borderLeftWidth, 10),
    height: parseInt(computed.lineHeight, 10) || parseInt(computed.fontSize, 10),
  };

  doc.body.removeChild(div);
  return coordinates;
}
