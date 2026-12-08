'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CHATGPT_DEMO_DESCRIPTION, DEMO_VIDEO_DESCRIPTION } from '@/lib/shared';

interface Slide {
  id: string;
  tab: string;
  note: string;
  sources: { src: string; type: string }[];
  poster: string;
  width: number;
  height: number;
  description: string;
}

/**
 * The two hero recordings, both real sessions with nothing staged.
 *
 * - claude.ai in the browser with the hosted connector, 6 September 2026. Four minutes cut to
 *   half a minute (the tool calls run as a time-lapse). Raw takes live in zoteus-gtm/demo.
 * - The ChatGPT iPhone app with the Zoteus plugin from the directory, 8 December 2026. Four
 *   minutes cut to fifty seconds. Account screens and chat history were cut and the
 *   developer name on the listing painted out; the raw take is not kept anywhere public.
 */
const SLIDES: Slide[] = [
  {
    id: 'claude',
    tab: 'claude.ai',
    note: 'Zoteus hosted connector, sped up',
    sources: [
      { src: '/demo/claude-ai.webm', type: 'video/webm' },
      { src: '/demo/claude-ai.mp4', type: 'video/mp4' },
    ],
    poster: '/demo/claude-ai-poster.jpg',
    width: 900,
    height: 768,
    description: DEMO_VIDEO_DESCRIPTION,
  },
  {
    id: 'chatgpt',
    tab: 'ChatGPT on iPhone',
    note: 'Zoteus plugin, sped up',
    sources: [{ src: '/demo/chatgpt-phone.mp4', type: 'video/mp4' }],
    poster: '/demo/chatgpt-phone-poster.jpg',
    width: 720,
    height: 1456,
    description: CHATGPT_DEMO_DESCRIPTION,
  },
];

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 3H3v6M15 21h6v-6M21 9V3h-6M3 15v6h6" />
    </svg>
  );
}

function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Plays the recordings in turn, muted and inline: when one ends the next starts, and after the
 * last it goes back to the first. Picking a tab stops the rotation and loops that recording.
 * Both share one frame sized to the claude.ai recording; the phone recording sits in the middle
 * of it at full height. Under prefers-reduced-motion nothing plays by itself and nothing
 * rotates: the poster shows, with controls. "Full size" opens the current recording in a dialog.
 */
export function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(false);
  const [open, setOpen] = useState(false);
  const slide = SLIDES[index];

  /* Start (or hold) the current recording whenever the slide changes. */
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion()) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      /* autoplay refused: the poster stays, which is fine */
    });
  }, [index]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      const video = ref.current;
      if (!video) return;
      if (mq.matches) video.pause();
      else video.play().catch(() => {});
    };
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const onEnded = useCallback(() => {
    if (picked || open) return;
    setIndex((i) => (i + 1) % SLIDES.length);
  }, [picked, open]);

  const pick = useCallback((i: number) => {
    setPicked(true);
    setIndex(i);
  }, []);

  /* The dialog's own close event: the close button, Esc and the backdrop all land here. */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setOpen(false);
      if (!reducedMotion()) ref.current?.play().catch(() => {});
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const openFull = useCallback(() => {
    setOpen(true);
    dialogRef.current?.showModal();
    ref.current?.pause();
  }, []);

  const loop = picked || reducedMotion();

  return (
    <>
      <figure id="research-example" tabIndex={-1} className="z-video z-panel scroll-mt-24">
        <div className="z-chat-bar items-center !py-2">
          <div className="z-roll-tabs" role="tablist" aria-label="Recordings">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-controls="z-roll-panel"
                className="z-roll-tab"
                onClick={() => pick(i)}
                data-umami-event="hero-demo-tab"
                data-umami-event-tab={s.id}
              >
                {s.tab}
              </button>
            ))}
          </div>
        </div>
        <div id="z-roll-panel" role="tabpanel" className="z-roll-frame">
          <video
            key={slide.id}
            ref={ref}
            className="z-roll-video"
            autoPlay={!reducedMotion()}
            controls
            muted
            loop={loop}
            playsInline
            preload="metadata"
            poster={slide.poster}
            width={slide.width}
            height={slide.height}
            aria-label={slide.description}
            onEnded={onEnded}
          >
            {slide.sources.map((s) => (
              <source key={s.src} src={s.src} type={s.type} />
            ))}
          </video>
        </div>
        <figcaption className="z-chat-cap z-video-cap">
          <span className="inline-flex items-center gap-3">
            <span className="z-roll-dots" aria-hidden>
              {SLIDES.map((s, i) => (
                <span key={s.id} className={i === index ? 'z-roll-dot is-on' : 'z-roll-dot'} />
              ))}
            </span>
            <span>{slide.note}</span>
          </span>
          <button type="button" className="z-video-expand" onClick={openFull}>
            <ExpandIcon />
            Full size
          </button>
        </figcaption>
      </figure>

      <dialog
        ref={dialogRef}
        className="z-lightbox"
        onClick={(e) => {
          /* the backdrop is the dialog itself; a click on the panel stops here */
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        aria-label="The Zoteus recording, full size"
      >
        <div className="z-lightbox-inner z-panel">
          <div className="z-chat-bar">
            <span className="z-label normal-case tracking-normal">{slide.tab}</span>
            <button type="button" className="z-lightbox-close" onClick={() => dialogRef.current?.close()}>
              Close
            </button>
          </div>
          {/* Mounted only while open, so the page loads one video, not two. */}
          {open && (
            <video
              key={slide.id}
              className="z-video-el"
              autoPlay
              muted
              loop
              playsInline
              controls
              poster={slide.poster}
              width={slide.width}
              height={slide.height}
              aria-label={slide.description}
            >
              {slide.sources.map((s) => (
                <source key={s.src} src={s.src} type={s.type} />
              ))}
            </video>
          )}
        </div>
      </dialog>
    </>
  );
}
