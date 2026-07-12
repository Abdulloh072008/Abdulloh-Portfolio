/**
 * `@modal` parallel-route slot fallback (TZ §5.1, ✅ REQUIREMENT). Rendered
 * whenever the URL does not match the intercepting route — i.e. on the normal
 * one-page view and on a hard visit/refresh of /projects/[id] (where the full
 * standalone page renders in the `children` slot instead). Returning null keeps
 * the slot empty rather than 404-ing the whole layout.
 */
export default function ModalDefault() {
  return null;
}
