/* Le moteur n’a pas accès au DOM : seules ces API, présentes aussi dans Node, lui sont permises. */
declare class TextEncoder {
  encode(input?: string): Uint8Array;
}
declare function structuredClone<T>(value: T): T;
