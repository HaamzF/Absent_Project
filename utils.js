export function getElement(text) {return document.querySelector(text);}

export function normalizeNisn(rawNisn) {
  if(rawNisn == null) return "";
  const id = String(rawNisn).replace(/\s/g, "").replace(/[\u200B-\u200D\uFEFF]/g, "");
  return id;
}