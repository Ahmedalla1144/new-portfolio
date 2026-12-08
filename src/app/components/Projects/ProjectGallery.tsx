import Image from "next/image";
import { useState } from "react";

function galleryUrls({ images, cover_image, image }: Project): string[] {
  const ordered = [...(images ?? [])].sort((a, b) => a.sort_order - b.sort_order);
  const cover = cover_image ?? ordered.find((entry) => entry.is_cover)?.url ?? image;
  return Array.from(new Set([cover, ...ordered.map((entry) => entry.url)].filter(
    (url): url is string => Boolean(url)
  )));
}

export default function ProjectGallery({ project }: { project: Project }) {
  const images = galleryUrls(project);
  const [activeUrl, setActiveUrl] = useState<string>();
  const [failedUrls, setFailedUrls] = useState<string[]>([]);
  const available = images.filter((url) => !failedUrls.includes(url));
  const current = activeUrl && available.includes(activeUrl) ? activeUrl : available[0];
  const currentIndex = images.indexOf(current);

  if (!images.length) return null;
  if (!current) {
    return (
      <div className="grid aspect-video place-items-center rounded-t-2xl bg-gray-950/50 px-4 text-center text-sm text-gray-400">
        Project image unavailable
      </div>
    );
  }

  const markFailed = (url: string) => setFailedUrls((failed) => failed.includes(url) ? failed : [...failed, url]);

  return (
    <div className="min-w-0" aria-label={project.title + " images"}>
      <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-gray-950/50">
        <Image
          key={current}
          src={current}
          onError={() => markFailed(current)}
          alt={project.title + (images.length > 1 ? " — screenshot " + (currentIndex + 1) : "")}
          fill
          sizes="(max-width: 480px) 90vw, 400px"
          unoptimized
          className="object-contain"
        />
      </div>
      {available.length > 1 && (
        <div className="flex gap-2 overflow-x-auto px-3 py-3">
          {available.map((url) => (
            <button
              key={url}
              type="button"
              aria-label={url === images[0] ? "Show cover image" : "Show screenshot " + (images.indexOf(url) + 1)}
              aria-pressed={url === current}
              onClick={() => setActiveUrl(url)}
              className={"relative aspect-video w-20 shrink-0 overflow-hidden rounded-md border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 " +
                (url === current ? "border-sky-300" : "border-gray-700 hover:border-gray-400")}
            >
              <Image src={url} alt="" fill sizes="80px" unoptimized className="object-cover" onError={() => markFailed(url)} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
