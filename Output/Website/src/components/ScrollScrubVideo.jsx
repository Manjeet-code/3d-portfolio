import { useEffect, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pins `children` for the duration of the scroll and scrubs the given
 * video's playhead in lockstep with scroll progress (0 -> 1), classic
 * "scroll-driven video" treatment. Falls back to a normal autoplay loop
 * when reduced motion is requested.
 *
 * Progress is exposed as a Framer Motion value (not React state) so
 * overlay content can react to every scroll tick via useTransform without
 * forcing a React re-render on each frame.
 */
export default function ScrollScrubVideo({
  src,
  reduced = false,
  scrollDistance = "120%",
  poster,
  children,
}) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const progress = useMotionValue(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoaded = () => setReady(true);
    video.addEventListener("loadedmetadata", onLoaded);
    return () => video.removeEventListener("loadedmetadata", onLoaded);
  }, []);

  useEffect(() => {
    if (reduced || !ready) return;
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;

    video.pause();

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: "top top",
      end: `+=${scrollDistance}`,
      pin: true,
      scrub: 0.4,
      onUpdate: (self) => {
        progress.set(self.progress);
        if (video.duration) {
          video.currentTime = self.progress * (video.duration - 0.05);
        }
      },
    });

    return () => st.kill();
  }, [reduced, ready, scrollDistance, progress]);

  return (
    <div ref={wrapRef} className="relative w-full h-screen overflow-hidden">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        loop={reduced}
        autoPlay={reduced}
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-void/55" />
      <div className="absolute inset-0">{children?.(progress)}</div>
    </div>
  );
}