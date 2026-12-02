import { useEffect, useRef, useState } from 'react';
import type { DsaTopic } from '../../data/dsa/dsaData';
import { DsaPreview } from './DsaPreview';

type Preview = { topic: DsaTopic; anchor: HTMLButtonElement };

export function DsaCardsGrid({ topics, modalOpen, onOpen }: {
  topics: DsaTopic[];
  modalOpen: boolean;
  onOpen: (anchor: HTMLButtonElement, id: string) => void;
}) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const pointerCard = useRef<HTMLButtonElement | null>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);

  function clearTimers() {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  }

  function dismiss() {
    clearTimers();
    setPreview(null);
  }

  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', escape);
    return () => {
      clearTimers();
      window.removeEventListener('keydown', escape);
    };
  }, []);

  function enter(anchor: HTMLButtonElement, topic: DsaTopic, keyboard = false) {
    if (modalOpen || window.matchMedia('(hover: none)').matches) return;
    clearTimers();
    if (keyboard) {
      setPreview({ topic, anchor });
    } else if (preview?.anchor !== anchor) {
      openTimer.current = window.setTimeout(() => {
        if (anchor.isConnected) setPreview({ topic, anchor });
      }, 250);
    }
  }

  function leave() {
    clearTimers();
    closeTimer.current = window.setTimeout(() => setPreview(null), 100);
  }

  function open(anchor: HTMLButtonElement, topic: DsaTopic) {
    dismiss();
    onOpen(anchor, topic.id);
  }

  return (
    <div className="dsa-cards-grid">
      {topics.map(topic => (
        <button
          key={topic.id}
          type="button"
          className="dsa-topic-card"
          aria-haspopup="dialog"
          aria-describedby={preview?.topic === topic && !modalOpen ? 'dsa-preview' : undefined}
          onPointerMove={event => {
            // Removing an overlay can generate an enter under a stationary cursor.
            // Start the dwell on the first real movement onto this card.
            if (event.pointerType === 'touch' || pointerCard.current === event.currentTarget) return;
            pointerCard.current = event.currentTarget;
            enter(event.currentTarget, topic);
          }}
          onPointerLeave={event => {
            pointerCard.current = null;
            if (event.pointerType !== 'touch' && !modalOpen) leave();
          }}
          onFocus={event => enter(event.currentTarget, topic, true)}
          onBlur={dismiss}
          onClick={event => open(event.currentTarget, topic)}
        >
          {topic.name}
        </button>
      ))}
      {!modalOpen && preview && topics.includes(preview.topic) && (
        <DsaPreview
          topic={preview.topic}
          anchor={preview.anchor}
          onEnter={clearTimers}
          onLeave={leave}
          onOpen={() => open(preview.anchor, preview.topic)}
        />
      )}
    </div>
  );
}
