/**
 * Route-level loading UI (TZ §5, ✅ REQUIREMENT). Shown while the dynamic page
 * (force-dynamic + live DB read) streams in. Each skeleton reuses the REAL
 * .card/.ct/.chips/.cardfoot shells with .sk bars swapped in for content, so
 * its spacing mirrors the live grid exactly and can never drift. No text → no
 * i18n. Shimmer freezes under prefers-reduced-motion via the global kill-switch
 * (guardrail §6). Decorative → aria-hidden.
 */
export default function Loading() {
  return (
    <section className="pad" aria-hidden>
      <div className="sh">
        <div className="sk" style={{ height: 11, width: 130, marginBottom: 18 }} />
        <div className="sk" style={{ height: 42, width: "min(360px, 62%)" }} />
      </div>

      <div className="grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <article key={i} className="card skel">
            <div className="ct">
              <div style={{ flex: 1 }}>
                <div className="sk" style={{ height: 9, width: 22, marginBottom: 9 }} />
                <div className="sk" style={{ height: 18, width: "72%" }} />
              </div>
              <div className="sk" style={{ height: 18, width: 62, borderRadius: 20 }} />
            </div>

            <div className="sk" style={{ height: 11, width: "100%", marginBottom: 7 }} />
            <div className="sk" style={{ height: 11, width: "94%", marginBottom: 7 }} />
            <div className="sk" style={{ height: 11, width: "58%", marginBottom: 20 }} />

            <div className="chips">
              <div className="sk" style={{ height: 24, width: 54, borderRadius: 6 }} />
              <div className="sk" style={{ height: 24, width: 68, borderRadius: 6 }} />
              <div className="sk" style={{ height: 24, width: 46, borderRadius: 6 }} />
            </div>

            <div className="cardfoot">
              <div className="sk" style={{ height: 13, width: 100 }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
