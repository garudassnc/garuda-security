/**
 * GlobalWatermark Component
 * 
 * Single, fixed background watermark that appears once across the entire website.
 * Uses position: fixed to stay static while content scrolls.
 * Non-interactive and fully responsive.
 */

export default function GlobalWatermark() {
  return (
    <div
      className="global-watermark"
      aria-hidden="true"
      role="presentation"
    >
      <img
        src="/logo.png"
        alt=""
        className="watermark-image"
        loading="eager"
        decoding="sync"
      />
    </div>
  );
}
