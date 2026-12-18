// Demo builds on Vercel download the same Pexels photographs into the site's assets.
declare const __BUNDLE_DEMO_PHOTOS__: boolean;

export function photoUrl(id: number): string {
  const extension = id === 15458049 ? "png" : "jpeg";
  return typeof __BUNDLE_DEMO_PHOTOS__ !== "undefined" && __BUNDLE_DEMO_PHOTOS__
    ? `/demo/photos/${id}.jpg`
    : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${extension}?auto=compress&cs=tinysrgb&w=960&fm=jpg`;
}
