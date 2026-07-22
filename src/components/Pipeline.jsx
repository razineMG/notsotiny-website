export default function Pipeline() {
  const baseUrl = import.meta.env.BASE_URL;
  return (
    <figure className="pipeline-figure">
      <img src={`${baseUrl}images/pipeline.png`} alt="NotSoTiny construction pipeline diagram" />
      <figcaption>
        Figure 1 — Tiny Tapeout shuttles flow through Filtering → Module Aggregation →
        Task Building → Temporal Deduplication, producing a clean, contamination-resilient
        benchmark of 1,112 module-completion tasks.
      </figcaption>
    </figure>
  );
}
