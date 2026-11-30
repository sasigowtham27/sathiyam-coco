// Light panel: brand logo above, product photo (or illustration), caption below.
export default function StudioTile({ product, accent, large = false }) {
  const src = product.image || product.studio;
  return (
    <div className={`studio ${product.image ? "studio--photo" : ""} ${large ? "studio--lg" : ""}`} style={{ "--accent": accent }}>
      <img className="studio__brand" src="/logo-tile.webp" alt="Sathiyam Coco Products" width="260" height="162" decoding="async" />
      <img className="studio__product" src={src} alt={product.name} width="560" height="636" loading="lazy" decoding="async" />
      <p className="studio__caption">{product.caption || product.name}</p>
    </div>
  );
}
