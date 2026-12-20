import { useEffect, type RefObject } from "react";
import { motionPreference } from "@/content/theme";

type MatteBuffers = { background: Uint8Array; queue: Int32Array };

function compositeForeground(frame: ImageData, { background, queue }: MatteBuffers) {
  const { data, width, height } = frame;
  background.fill(0);
  let tail = 0;

  function visit(pixel: number, threshold = 233) {
    if (background[pixel]) return;
    const offset = pixel * 4;
    const low = Math.min(data[offset], data[offset + 1], data[offset + 2]);
    const high = Math.max(data[offset], data[offset + 1], data[offset + 2]);
    if (low < threshold || high - low > 16) return;
    background[pixel] = 1;
    queue[tail++] = pixel;
  }

  // Limit the background seed to connected, near-white pixels. Opaque shirt and
  // facial highlights inside the silhouette never enter the edge matte.
  for (let x = 0; x < width; x++) {
    visit(x);
    visit((height - 1) * width + x);
  }
  for (let y = 1; y < height - 1; y++) {
    visit(y * width);
    visit(y * width + width - 1);
  }
  function expandFrom(start: number, threshold: number) {
    for (let head = start; head < tail; head++) {
      const pixel = queue[head];
      const x = pixel % width;
      if (x > 0) visit(pixel - 1, threshold);
      if (x < width - 1) visit(pixel + 1, threshold);
      if (pixel >= width) visit(pixel - width, threshold);
      if (pixel < width * (height - 1)) visit(pixel + width, threshold);
    }
  }
  expandFrom(0, 233);

  let left = width;
  let right = 0;
  let top = height;
  let bottom = 0;
  for (let pixel = 0; pixel < background.length; pixel++) {
    if (background[pixel]) continue;
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }

  // When the shoes meet, the white studio backdrop between the trouser legs
  // can become enclosed. Seed that gap below the jacket, away from the shirt.
  const enclosedStart = tail;
  const inset = Math.floor((right - left) / 4);
  for (let y = Math.ceil(top + (bottom - top) * 0.58); y < bottom; y++) {
    for (let x = left + inset; x <= right - inset; x++) {
      const pixel = y * width + x;
      const offset = pixel * 4;
      if (Math.min(data[offset], data[offset + 1], data[offset + 2]) >= 228) visit(pixel, 228);
    }
  }
  expandFrom(enclosedStart, 208);

  for (let pixel = 0; pixel < background.length; pixel++) {
    const offset = pixel * 4;
    if (background[pixel]) {
      data[offset + 3] = 0;
      continue;
    }

    const x = pixel % width;
    const y = Math.floor(pixel / width);
    if (x < 2 || x >= width - 2 || y < 2 || y >= height - 2) continue;
    if (!background[pixel - 1] && !background[pixel + 1] &&
        !background[pixel - width] && !background[pixel + width] &&
        !background[pixel - 2] && !background[pixel + 2] &&
        !background[pixel - 2 * width] && !background[pixel + 2 * width]) continue;

    const contrast = 255 - Math.min(data[offset], data[offset + 1], data[offset + 2]);
    const opacity = Math.min(1, contrast / 195);
    if (opacity < 0.12) {
      data[offset + 3] = 0;
      continue;
    }

    // Recover foreground RGB from the white-backed mixture before applying alpha.
    // This compensates for white spill rather than merely fading the bright fringe.
    for (let channel = 0; channel < 3; channel++) {
      data[offset + channel] = 255 - (255 - data[offset + channel]) / opacity;
    }
    data[offset + 3] = 255 * opacity;
  }
}

export function useDarkCharacter(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>,
  posterUrl: string | null,
  unavailable: boolean,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context) return;
    const output = canvas;
    const drawing = context;
    const video = videoRef.current;
    const poster = new Image();
    const root = document.documentElement;
    const motion = matchMedia(motionPreference);
    let frame = 0;
    let buffers: MatteBuffers | undefined;

    function cancelFrame() {
      if (!frame) return;
      if (video?.cancelVideoFrameCallback) video.cancelVideoFrameCallback(frame);
      else cancelAnimationFrame(frame);
      frame = 0;
    }

    function update() {
      cancelFrame();
      if (root.dataset.theme !== "dark") return;

      const playingFrame = video && !motion.matches && video.readyState >= 2;
      const source = playingFrame ? video : poster;
      const sourceWidth = playingFrame ? video.videoWidth : poster.naturalWidth;
      const sourceHeight = playingFrame ? video.videoHeight : poster.naturalHeight;
      if (sourceWidth && sourceHeight) {
        const width = Math.min(640, sourceWidth);
        const height = Math.round(sourceHeight * width / sourceWidth);
        if (output.width !== width || output.height !== height || !buffers) {
          output.width = width;
          output.height = height;
          buffers = { background: new Uint8Array(width * height), queue: new Int32Array(width * height) };
        }
        drawing.clearRect(0, 0, width, height);
        drawing.drawImage(source, 0, 0, width, height);
        const pixels = drawing.getImageData(0, 0, width, height);
        compositeForeground(pixels, buffers);
        drawing.putImageData(pixels, 0, 0);
        output.dataset.ready = "";
      }

      if (video && !motion.matches && !video.paused) {
        frame = video.requestVideoFrameCallback ? video.requestVideoFrameCallback(update) : requestAnimationFrame(update);
      }
    }

    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    poster.addEventListener("load", update);
    video?.addEventListener("loadeddata", update);
    video?.addEventListener("seeked", update);
    video?.addEventListener("playing", update);
    motion.addEventListener("change", update);
    if (posterUrl) poster.src = posterUrl;
    update();
    return () => {
      observer.disconnect();
      cancelFrame();
      poster.removeEventListener("load", update);
      video?.removeEventListener("loadeddata", update);
      video?.removeEventListener("seeked", update);
      video?.removeEventListener("playing", update);
      motion.removeEventListener("change", update);
      delete output.dataset.ready;
    };
  }, [canvasRef, videoRef, posterUrl, unavailable]);
}
