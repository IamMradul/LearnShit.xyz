import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { DsaTopic } from '../../data/dsa/dsaData';
import { TimeValue } from './ComplexityLegend';
import './dsaPreview.css';

export function DsaPreview({ topic, anchor, onEnter, onLeave, onOpen }: {
  topic: DsaTopic;
  anchor: HTMLButtonElement;
  onEnter: () => void;
  onLeave: () => void;
  onOpen: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = panel.current!;
    function position() {
      if (!anchor.isConnected) return;
      const rect = anchor.getBoundingClientRect();
      const grid = anchor.parentElement!.getBoundingClientRect();
      const { clientHeight: height, clientWidth: width } = document.documentElement;
      const gutter = 8;
      const flip = rect.top + element.offsetHeight > height - gutter;
      const rightAlign = Math.abs(rect.right - grid.right) < 2 || rect.left + element.offsetWidth > width - gutter;
      const x = rightAlign ? rect.right - element.offsetWidth : rect.left;
      const y = flip ? rect.bottom - element.offsetHeight : rect.top;
      element.style.left = Math.max(gutter, Math.min(x, width - element.offsetWidth - gutter)) + 'px';
      element.style.top = Math.max(gutter, Math.min(y, height - element.offsetHeight - gutter)) + 'px';
      element.style.setProperty('--preview-origin', (rightAlign ? 'right' : 'left') + (flip ? ' bottom' : ' top'));
    }
    position();
    const observer = new ResizeObserver(position);
    observer.observe(element);
    observer.observe(anchor);
    window.addEventListener('scroll', position, true);
    window.addEventListener('resize', position);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', position, true);
      window.removeEventListener('resize', position);
    };
  }, [anchor]);

  return createPortal(
    <div ref={panel} id="dsa-preview" role="tooltip" className="dsa-preview"
      onPointerEnter={onEnter} onPointerLeave={onLeave}
      onMouseDown={event => event.preventDefault()} onClick={onOpen}>
      <div className="dsa-preview-content">
        <strong>{topic.name}</strong>
        <table>
          <thead><tr><th>Operation</th><th>Time</th><th>Space</th></tr></thead>
          <tbody>{topic.operations.map(op => (
            <tr key={op.name}><th scope="row">{op.name}</th><td><TimeValue value={op.time} /></td><td>{op.space}</td></tr>
          ))}</tbody>
        </table>
      </div>
    </div>, document.body
  );
}
