export function isVideo(url) {
  return (
    url &&
    (url.startsWith("data:video/") || /\.(mp4|webm|ogg)(\?.*)?$/i.test(url))
  );
}