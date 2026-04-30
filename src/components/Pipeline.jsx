export default function Pipeline() {
  // Replace `pipeline.svg` in `public/images/` with the real figure when ready.
  const baseUrl = import.meta.env.BASE_URL;
  return (
    <figure className="pipeline-figure">
      <img src={`${baseUrl}images/pipeline.svg`} alt="NotSoTiny construction pipeline diagram" />
      <figcaption>
        Figure 1 — Tiny Tapeout shuttles flow through Filtering → Module Aggregation →
        Task Building → Temporal Deduplication, producing a clean, contamination-resilient
        benchmark of 1,112 module-completion tasks.
      </figcaption>
    </figure>
  );
}
