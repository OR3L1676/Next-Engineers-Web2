import type { MouseEvent } from "react";

// For <video preload="none" controls>: until the video has loaded, Chromium ignores clicks on the
// video surface (only the small play button works). This starts playback on that first click.
// It runs after the browser's own click handling, so if the browser already started playback
// (play button, Firefox, Safari) the video is no longer paused and nothing happens here.
export const playOnFirstClick = (event: MouseEvent<HTMLVideoElement>) => {
  const video = event.currentTarget;
  setTimeout(() => {
    if (video.paused && video.readyState === HTMLMediaElement.HAVE_NOTHING) {
      video.play().catch(() => {});
    }
  }, 0);
};
