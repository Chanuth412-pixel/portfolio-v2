"use client";

import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import type { Focus, Identity } from "@/content/portfolio";
import { Reveal } from "./reveal";

export function IdCard({ portrait, identity, focus }: { portrait: string | null; identity: Identity; focus: readonly Focus[] }) {
  const [flipped, setFlipped] = useState(false);
  const restAngle = -4;
  const angle = useMotionValue(restAngle);
  const swing = useSpring(angle, { stiffness: 100, damping: 11, mass: 1.2 });
  const reducedMotion = useReducedMotion();
  const drag = useRef<{ pointerId: number; startX: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  function release(event: PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    if (gesture?.pointerId !== event.pointerId) return;
    suppressClick.current = gesture.moved;
    drag.current = null;
    angle.set(restAngle);
  }

  return (
    <Reveal className="badge-display" delay={70}>
      <motion.div className="badge-hanging" style={{ rotate: reducedMotion ? 0 : swing }}>
        <div className="lanyard" aria-hidden="true">
          <span /><span /><i /><b />
        </div>
        <button
          className="id-card"
          type="button"
          aria-label="Flip developer ID"
          aria-pressed={flipped}
          aria-describedby="id-card-description"
          data-flipped={flipped}
          onClick={(event) => {
            if (event.detail > 0 && suppressClick.current) {
              suppressClick.current = false;
              return;
            }
            setFlipped((value) => !value);
            if (!reducedMotion) {
              swing.jump(flipped ? -10 : 4);
              swing.set(restAngle);
            }
          }}
          onPointerDown={(event) => {
            suppressClick.current = false;
            if (reducedMotion || event.button !== 0 || !event.isPrimary) return;
            drag.current = { pointerId: event.pointerId, startX: event.clientX, moved: false };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (reducedMotion) return;
            const gesture = drag.current;
            if (gesture?.pointerId === event.pointerId) {
              const delta = event.clientX - gesture.startX;
              if (Math.abs(delta) > 6) gesture.moved = true;
              if (gesture.moved) angle.set(restAngle + Math.max(-26, Math.min(26, delta / 4)));
            } else if (event.pointerType === "mouse") {
              const bounds = event.currentTarget.getBoundingClientRect();
              angle.set((event.clientX - bounds.left) / bounds.width * 14 - 7);
            }
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onLostPointerCapture={release}
          onPointerLeave={() => { if (!drag.current) angle.set(restAngle); }}
        >
          <span className="id-card-inner">
            <span className="id-face id-front" aria-hidden={flipped}>
              <span className="id-slot" aria-hidden="true" />
              <span className="id-header"><span>{identity.mark}</span> Developer ID</span>
              {portrait && <span className="id-photo"><Image src={portrait} alt="" fill sizes="170px" /></span>}
              <span className="id-name">{identity.name ?? identity.role}</span>
              {identity.name && <span className="id-role">{identity.role}</span>}
            </span>
            <span className="id-face id-back" aria-hidden={!flipped}>
              <span className="id-slot" aria-hidden="true" />
              <span className="id-header"><span>{identity.mark}</span> Developer ID</span>
              <span className="id-back-label">Engineering interests</span>
              {focus.map(({ id, name }) => <span key={id} className="id-interest">{name}</span>)}
            </span>
          </span>
        </button>
      </motion.div>
      <p className="badge-instruction" id="id-card-description">
        <RotateCcw size={13} aria-hidden="true" />
        Select to flip the ID
      </p>
      <span className="sr-only" role="status">{flipped ? `Back of developer ID. ${focus.map(({ name }) => name).join(", ")}.` : "Front of developer ID."}</span>
    </Reveal>
  );
}
