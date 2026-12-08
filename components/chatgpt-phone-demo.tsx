'use client';

import { useEffect, useRef } from 'react';
import { CHATGPT_DEMO_DESCRIPTION } from '@/lib/shared';

/**
 * The ChatGPT app on an iPhone, with Zoteus installed from ChatGPT's plugin directory,
 * recorded on 8 December 2026 against a real Zotero library. Four minutes cut to fifty
 * seconds: the tool calls run four to five times faster than they did. Account details,
 * the sign-in screens and the chat history were cut, and the developer name on the listing
 * was painted out. The raw take is not kept in this repository.
 *
 * Plays muted, inline, on a loop, like the claude.ai recording. Under
 * prefers-reduced-motion it stays on the poster frame with controls.
 */
export function ChatGptPhoneDemo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      if (mq.matches) {
        video.pause();
        video.removeAttribute('autoplay');
      } else {
        video.play().catch(() => {
          /* autoplay refused: the poster stays, which is fine */
        });
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  return (
    <figure className="z-panel mx-auto w-full max-w-[19rem] overflow-hidden lg:mx-0 lg:justify-self-end">
      <div className="z-chat-bar">
        <span className="z-label normal-case tracking-normal">ChatGPT on iPhone</span>
        <span className="z-label normal-case tracking-normal">Zoteus plugin</span>
      </div>
      <video
        ref={ref}
        className="z-video-el"
        autoPlay
        controls
        muted
        loop
        playsInline
        preload="metadata"
        poster="/demo/chatgpt-phone-poster.jpg"
        width={720}
        height={1456}
        aria-label={CHATGPT_DEMO_DESCRIPTION}
      >
        <source src="/demo/chatgpt-phone.mp4" type="video/mp4" />
      </video>
    </figure>
  );
}
