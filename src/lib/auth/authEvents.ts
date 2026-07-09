export const AUTH_UNAUTHORIZED_EVENT = "nugawena:unauthorized";

export function emitUnauthorized() {
  window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
}
