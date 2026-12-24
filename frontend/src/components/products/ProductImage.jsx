import { useEffect, useState } from "react";
import { getProductPhotoUrl } from "../../utils/productImages.js";
import { ProductArt } from "./ProductArt.jsx";

export function ProductImage({ product, className = "" }) {
  const photo = getProductPhotoUrl(product);
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [photo]);

  if (photo && !failed) {
    return (
      <img
        src={photo}
        alt=""
        loading="lazy"
        className={`object-contain ${className}`}
        onError={() => setFailed(true)}
      />
    );
  }

  return <ProductArt product={product} className={className} />;
}
