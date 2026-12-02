/**
 * Typed env access — poori app me environment variables sirf yahan se
 * parhe jate hain (STRUCTURE.md ka env rule).
 *
 * Vite env values build-time par bake hoti hain: `VITE_API_URL` badalna
 * ho to nayi build chahiye, sirf server restart kaafi nahi.
 *
 * Semantics (Phase S1 se pehle api-client ke andar thi, bilkul waisi hi):
 * - `VITE_API_URL` set na ho to base URL "" (khali) hai — API disabled
 *   samjha jata hai aur requests customer-facing "unavailable" error deti hain.
 * - Aakhir me ek trailing slash ho to hata diya jata hai.
 */
export function getApiBaseUrl(): string {
  return (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
}
