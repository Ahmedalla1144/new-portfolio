import Image from "next/image";
import { useEffect, useState } from "react";
import { animated, useReducedMotion, useTransition } from "react-spring";

export function galleryUrls({ images, cover_image, image }: Project): string[] {
  const ordered = [...(images ?? [])].sort((a, b) => a.sort_order - b.sort_order);
  const cover = cover_image ?? ordered.find((entry) => entry.is_cover)?.url ?? image;
  return Array.from(new Set([cover, ...ordered.map((entry) => entry.url)].filter(
    (url): url is string => Boolean(url)
  )));
}

export default function ProjectGallery({ project, rotating, onRotationEnd }: {
  project: Project;
  rotating: boolean;
  onRotationEnd: () => void;
}) {
  const images = galleryUrls(project);
  const [activeUrl, setActiveUrl] = useState<string>();
  const [failedUrls, setFailedUrls] = useState<string[]>([]);
  const [rotationStep, setRotationStep] = useState(0);
  const [manuallySelected, setManuallySelected] = useState(false);
  const available = images.filter((url) => !failedUrls.includes(url));
  const imageCount = available.length;
  const current = activeUrl && available.includes(activeUrl)
    ? activeUrl
    : available[rotationStep < imageCount * 2 ? rotationStep % imageCount : 0];
  const currentIndex = images.indexOf(current);
  const reducedMotion = useReducedMotion();
  const slides = useTransition(current ? [current] : [], {
    keys: (url) => url,
    initial: { transform: "translateX(0%)" },
    from: { transform: "translateX(100%)" },
    enter: { transform: "translateX(0%)" },
    leave: { transform: "translateX(-100%)" },
    config: { duration: 350 },
    immediate: reducedMotion === true,
  });

  useEffect(() => {
    if (!rotating) return;
    if (manuallySelected || imageCount < 2 || rotationStep >= imageCount * 2 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onRotationEnd();
      return;
    }

    const timer = window.setTimeout(() => setRotationStep(rotationStep + 1), 2500);
    return () => window.clearTimeout(timer);
  }, [rotating, manuallySelected, imageCount, rotationStep, onRotationEnd]);

  if (!images.length) return null;
  if (!current) {
    return (
      <div className="grid aspect-[2/1] place-items-center rounded-t-2xl bg-gray-950/50 px-4 text-center text-sm text-gray-400">
        Project image unavailable
      </div>
    );
  }

  const markFailed = (url: string) => setFailedUrls((failed) => failed.includes(url) ? failed : [...failed, url]);
  const liveUrl = project.visit?.trim();
  const liveLink = liveUrl && /^https?:\/\//i.test(liveUrl)
    ? { href: liveUrl, target: "_blank", rel: "noopener noreferrer" }
    : undefined;
  const Cover = liveLink ? "a" : "div";
  const Thumbnail = liveLink ? "a" : "button";
  const liveLabel = `Open ${project.title} live demo (opens in a new tab)`;

  return (
    <div className="min-w-0" aria-label={project.title + " images"}>
      <Cover
        {...liveLink}
        aria-label={liveLink ? liveLabel : undefined}
        className="relative block aspect-[2/1] overflow-hidden rounded-t-2xl bg-gray-950/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
      >
        {slides((style, url) => (
          <animated.div
            style={style}
            className="absolute inset-0"
            aria-hidden={url !== current}
          >
            <Image
              src={url}
              onError={() => markFailed(url)}
              alt={project.title + (images.length > 1 ? " — screenshot " + (currentIndex + 1) : "")}
              fill
              sizes="(max-width: 480px) 90vw, 400px"
              unoptimized
              className="object-cover object-top"
            />
          </animated.div>
        ))}
      </Cover>
      {available.length > 1 && (
        <div className="flex gap-2 overflow-x-auto px-3 py-3">
          {available.map((url) => (
            <Thumbnail
              key={url}
              {...(liveLink ?? { type: "button" })}
              aria-label={liveLink
                ? `${liveLabel}, screenshot ${images.indexOf(url) + 1}`
                : url === images[0] ? "Show cover image" : "Show screenshot " + (images.indexOf(url) + 1)}
              aria-current={liveLink && url === current ? "true" : undefined}
              aria-pressed={liveLink ? undefined : url === current}
              onClick={() => {
                setManuallySelected(true);
                setActiveUrl(url);
              }}
              className={"relative aspect-video w-20 shrink-0 overflow-hidden rounded-md border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 " +
                (url === current ? "border-sky-300" : "border-gray-700 hover:border-gray-400")}
            >
              <Image src={url} alt="" fill sizes="80px" unoptimized className="object-cover" onError={() => markFailed(url)} />
            </Thumbnail>
          ))}
        </div>
      )}
    </div>
  );
}
