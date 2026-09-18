export const DEFAULT_DISH_IMAGE = "/images/default-plat.webp";

export function getDishImageUrl(url?: string | null) {
  const source = url?.trim();
  if (!source) return DEFAULT_DISH_IMAGE;

  try {
    const cloudinaryUrl = new URL(source);
    const uploadMarker = "/image/upload/";

    if (
      cloudinaryUrl.hostname !== "res.cloudinary.com" ||
      !cloudinaryUrl.pathname.includes(uploadMarker)
    ) {
      return source;
    }

    const [prefix, assetPath] = cloudinaryUrl.pathname.split(uploadMarker);
    const segments = assetPath.split("/");
    const versionIndex = segments.findIndex((segment) => /^v\d+$/.test(segment));

    // Une URL sans transformation place généralement la version en premier.
    // On conserve intactes les URLs déjà transformées par l'administrateur.
    if (versionIndex !== 0) return source;

    cloudinaryUrl.pathname = `${prefix}${uploadMarker}f_auto,q_auto,w_240,c_fill,g_auto/${assetPath}`;
    return cloudinaryUrl.toString();
  } catch {
    return source;
  }
}
