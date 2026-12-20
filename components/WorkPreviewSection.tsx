"use client";

import { ArrowUpRight, BriefcaseBusiness, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { usePreviewSound } from "@/components/WorkPreviewSound";

const floatingPreviewQuery = "(min-width: 48rem) and (hover: hover) and (pointer: fine)";
const textPreviewQuery = `${floatingPreviewQuery} and (min-height: 40rem)`;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const previewMargin = 12;

type WorkPreviewItem = {
  title: string;
  summary: string;
  metadata: string;
  previewDescriptionId?: string;
  image?: { src: string; width: number; height: number };
} & (
  | { articleHref: string; href?: never; card?: never }
  | { articleHref?: never; href?: string; card: ReactNode }
);

type PreviewAnchor = { x: number; input: "pointer" | "keyboard" };

function positionPreview(panel: HTMLDivElement, { x, input }: PreviewAnchor) {
  const gap = 16;
  let left = x + gap;
  panel.toggleAttribute("data-pointer-preview", input === "pointer");

  if (input === "keyboard") {
    const content = panel.closest("main")?.getBoundingClientRect();
    const start = (content?.left ?? 0) + previewMargin;
    const width = panel.offsetWidth;
    const right = (content?.right ?? document.documentElement.clientWidth) - previewMargin - width;
    if (left > right) left = x - width - gap;
    left = Math.max(start, Math.min(left, right));
  }

  panel.style.setProperty("--work-preview-x", `${left}px`);
}

export function WorkPreviewSection({
  id,
  heading,
  items,
  emptyMessage,
  textOnly = false,
}: {
  id: string;
  heading: string;
  items: WorkPreviewItem[];
  emptyMessage?: string;
  textOnly?: boolean;
}) {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previewAnchor = useRef<PreviewAnchor>({ x: 0, input: "pointer" });
  const { soundEnabled, toggleSound, playClick } = usePreviewSound();
  const hasPreviews = items.some((item) => !item.articleHref);
  const previewQuery = textOnly ? textPreviewQuery : floatingPreviewQuery;

  useEffect(() => {
    if (previewIndex === null) return;

    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") setPreviewIndex(null);
    }

    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [previewIndex]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const trigger = panel?.previousElementSibling;
    if (!panel || !trigger) return;

    const hoverInput = window.matchMedia(previewQuery);

    function placePanel(panel: HTMLDivElement, trigger: Element) {
      const { top, bottom } = trigger.getBoundingClientRect();
      const { clientHeight } = document.documentElement;

      if (!hoverInput.matches || bottom < 0 || top > clientHeight) {
        setPreviewIndex(null);
        return;
      }

      positionPreview(panel, previewAnchor.current);
      panel.style.setProperty("--work-preview-top", `${Math.min(top + 4, clientHeight - panel.offsetHeight - previewMargin)}px`);
    }

    const reposition = () => placePanel(panel, trigger);
    reposition();
    const resizeObserver = new ResizeObserver(reposition);
    resizeObserver.observe(panel);
    hoverInput.addEventListener("change", reposition);
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, { passive: true });

    return () => {
      resizeObserver.disconnect();
      hoverInput.removeEventListener("change", reposition);
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition);
    };
  }, [previewIndex, previewQuery]);

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="work-preview-section" data-text-only={textOnly || undefined}>
      <h1 id={`${id}-heading`} className="sr-only">{heading}</h1>
      {items.length > 0 && (
        <button
          type="button"
          className="work-sound"
          aria-label="Preview sound"
          aria-pressed={soundEnabled}
          onClick={toggleSound}
        >
          {soundEnabled ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
        </button>
      )}

      {items.length === 0 && emptyMessage && <p className="text-(--fg-muted)">{emptyMessage}</p>}
      <ol className="work-list" data-previews={hasPreviews || undefined} role="list" hidden={items.length === 0}>
        {items.map((item, index) => {
          const active = previewIndex === index;
          const titleId = `${id}-title-${index}`;
          const hoverHandlers: HTMLAttributes<HTMLElement> = {
            onPointerEnter(event) {
              if (event.pointerType !== "mouse" || !window.matchMedia(previewQuery).matches) return;
              if (active) return;
              if (!item.articleHref) {
                previewAnchor.current = { x: event.clientX, input: "pointer" };
                setPreviewIndex(index);
              }
              playClick();
            },
            onPointerMove(event) {
              if (!active || event.pointerType !== "mouse" || !panelRef.current) return;
              previewAnchor.current = { x: event.clientX, input: "pointer" };
              positionPreview(panelRef.current, previewAnchor.current);
            },
            onPointerLeave(event) {
              if (event.pointerType !== "mouse") return;
              setPreviewIndex((current) => current === index ? null : current);
            },
          };

          const rowContent = (
            <>
              <span className="work-index" aria-hidden="true">[{String(index + 1).padStart(2, "0")}]</span>
              {item.image ? (
                <Image
                  src={`${basePath}${item.image.src}`}
                  alt=""
                  width={item.image.width}
                  height={item.image.height}
                  className="work-thumbnail"
                />
              ) : !item.articleHref && !textOnly && (
                <span className="work-thumbnail work-thumbnail-placeholder" aria-hidden="true">
                  <BriefcaseBusiness size={20} />
                </span>
              )}
              <span className="work-row-text">
                <span id={titleId} className="work-row-title">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-row-link"
                      aria-describedby={item.previewDescriptionId}
                      onFocus={item.previewDescriptionId ? (event) => {
                        if (!event.currentTarget.matches(":focus-visible") || !window.matchMedia(previewQuery).matches) return;
                        previewAnchor.current = { x: event.currentTarget.getBoundingClientRect().right, input: "keyboard" };
                        setPreviewIndex(index);
                      } : undefined}
                      onBlur={item.previewDescriptionId ? () => {
                        setPreviewIndex((current) => current === index ? null : current);
                      } : undefined}
                    >
                      {item.title}<ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : item.title}
                </span>
                <span className="work-row-summary">{item.summary}</span>
              </span>
              {item.metadata && <span className="work-row-metadata">{item.metadata}</span>}
            </>
          );

          return (
            <li key={item.articleHref ?? item.title} className="work-entry">
              {item.articleHref ? (
                <Link
                  href={item.articleHref}
                  className="work-row work-article-row"
                  aria-labelledby={titleId}
                  onPointerEnter={hoverHandlers.onPointerEnter}
                >
                  {rowContent}
                </Link>
              ) : (
                <div
                  className={textOnly ? "work-row work-preview-row work-article-row" : "work-row work-preview-row"}
                  data-previewing={active || undefined}
                  {...hoverHandlers}
                >
                  {rowContent}
                </div>
              )}

              {!item.articleHref && (
                <div
                  ref={active ? panelRef : undefined}
                  inert={active}
                  className={active ? "work-preview work-preview-floating" : "work-preview"}
                >
                  {item.card}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
