import React, { useEffect, useRef, useState } from 'react';
import './TimelineBlock.scss';
import 'swiper/css';
import 'swiper/css/navigation'
import gsap from 'gsap';
import EventsSlider from './EventsSlider/EventsSlider';

type EventItem = { year: number; text: string };
type Segment = { startYear: number; endYear: number; theme: string; events: EventItem[] };

interface Props {
  segments: Segment[]; 
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

const TimelineBlock: React.FC<Props> = ({ segments }) => {
  const segCount = clamp(segments.length, 2, 6);
  const [activeIdx, setActiveIdx] = useState(0);
  const bigLeftRef = useRef<HTMLDivElement | null>(null);
  const bigRightRef = useRef<HTMLDivElement | null>(null);
  const circleRef = useRef<HTMLDivElement | null>(null);

  const points = (() => {
    const count = segCount;
    const arr: { x: number; y: number; angle: number, theme: string }[] = [];
    const radius = 265;
    const angleStep = (2 * Math.PI) / count;

    for (let i = 0; i < count; i++) {
      const angle = (i - activeIdx) * angleStep - Math.PI / 3;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      arr.push({ x, y, angle, theme: segments[i].theme });
    }
    return arr;
  })();

  useEffect(() => {
    const leftEl = bigLeftRef.current;
    const rightEl = bigRightRef.current;

    if (!leftEl || !rightEl) return;

    const startYear = Number(leftEl.textContent) || 0;
    const endYear = Number(rightEl.textContent) || 0;

    const newStart = segments[activeIdx]?.startYear ?? 0;
    const newEnd = segments[activeIdx]?.endYear ?? 0;

    const obj = { s: startYear, e: endYear };

    gsap.to(obj, {
      s: newStart,
      e: newEnd,
      duration: 8,
      ease: "power2.inOut",
      onUpdate: () => {
        leftEl.textContent = Math.round(obj.s).toString();
        rightEl.textContent = Math.round(obj.e).toString();
      },
    })

    points.forEach((p, i) => {
      gsap.to(`.dot-${i}`, {
        x: p.x,
        y: p.y,
        duration: 0.6,
      });
    });
  }, [activeIdx, segments]);


  return (
    <div className="timeline-block" data-segcount={segCount}>
      <h2 className="timeline-title">Исторические<br /> даты</h2>
      <div className='center-wrapper'>
        <div className="timeline-center">
          <div className="numbers">
            <div className="big-number left" ref={bigLeftRef}>
              {String(segments[activeIdx]?.startYear ?? '')}
            </div>
            <div className="big-number right" ref={bigRightRef}>
              {String(segments[activeIdx]?.endYear ?? '')}
            </div>
          </div>

          <div className="circle" ref={circleRef}>
            <svg className="circle-svg" viewBox="-265 -265 530 530" preserveAspectRatio="none">

              <circle cx="0" cy="0" r="265" className="circle-path" />
            </svg>

            {points.map((p, i) => (
              <div
                key={i}
                className={`dot dot-${i} ${i === activeIdx ? 'active' : ''}`}
                style={{ transform: `translate(${p.x}px, ${p.y}px)` }}
                onClick={() => setActiveIdx(i)}
                aria-label={`Segment ${i + 1}`}
              >
                <span className='dot-number'>{i + 1}</span>
                <span className='dot-theme'>{p.theme}</span>
              </div>
            ))}
          </div>


        </div>
        <div className="timeline-controls">
          <div className="counter">{String(activeIdx + 1).padStart(2, '0')}/{String(segCount).padStart(2, '0')}</div>
          <div className='timeline-controls-buttons'>
            <button className="btn prev" onClick={() => setActiveIdx((activeIdx - 1 + segCount) % segCount)}>‹</button>
            <button className="btn next" onClick={() => setActiveIdx((activeIdx + 1) % segCount)}>›</button>
          </div>
        </div>
      </div>


      <div className="timeline-bottom">
        <EventsSlider segments={segments} activeIdx={activeIdx} />
      </div>
    </div>
  );
};

export default TimelineBlock;