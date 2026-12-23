/** Tiny event bridge: any button / the advisor calls openRzp(...); <BrRzpModal /> listens. */
export const OPEN_RZP_EVENT = "br:open-rzp";

export type OpenRzpDetail = { name: string; amtInt: number; desc: string };

/** old: openRzp(name, amtInt, desc) */
export function openRzp(name: string, amtInt: number, desc: string) {
  window.dispatchEvent(new CustomEvent<OpenRzpDetail>(OPEN_RZP_EVENT, { detail: { name, amtInt, desc } }));
}
