import { useState } from "react";
import { IconSmartphone } from "./Icons";

/** Project screenshot that swaps to a placeholder when the image fails to load. */
export default function ProjectImage({ src, alt = "", ...rest }) {
  // Remember which src failed, so switching to another project tries again.
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <span
        className="img-fallback"
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
      >
        <IconSmartphone aria-hidden="true" />
      </span>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailedSrc(src)} {...rest} />;
}
