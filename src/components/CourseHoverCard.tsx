import React, { useMemo } from 'react';
import {
  Award,
  BookOpen,
  CalendarDays,
  Clock,
  Info,
  Lock,
  MapPin,
  User,
} from 'lucide-react';
import { PERIOD_TIMES } from '../data/jaistCatalog2026';
import type { CourseOffering, MajorArea } from '../types/planner';
import { resolveDivisionForMajor } from '../utils/creditEngine';
import { DIVISION_META } from '../utils/divisionMeta';

export interface HoverAnchorRect {
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
  height: number;
}

interface CourseHoverCardProps {
  offering: CourseOffering;
  anchorRect: HoverAnchorRect;
  activeMajor: MajorArea;
  isJaistHuman: boolean;
}

const LANGUAGE_FULL: Record<CourseOffering['language'], string> = {
  E: 'English',
  J: 'Japanese',
  EJ: 'English & Japanese',
};

const MAJORS: MajorArea[] = ['IS', 'KS', 'MS'];

export const CourseHoverCard: React.FC<CourseHoverCardProps> = ({
  offering,
  anchorRect,
  activeMajor,
  isJaistHuman,
}) => {
  const effDiv = resolveDivisionForMajor(offering, activeMajor, isJaistHuman);
  const isLockedRestricted = Boolean(
    offering.jaistHuman?.restrictedToTrack && !isJaistHuman
  );

  const scheduleSummary = useMemo(() => {
    if (offering.meetings.length > 0) {
      const parts = offering.meetings.map((m) => {
        const timeText = m.note ? `${PERIOD_TIMES[m.period].time} · ${m.note}` : PERIOD_TIMES[m.period].time;
        return `${m.day} Prd ${m.period} (${timeText})`;
      });
      if (offering.intensiveDates) {
        parts.push(offering.intensiveDates);
      }
      return parts.join(' / ');
    }
    if (offering.intensiveDates) {
      return offering.intensiveDates;
    }
    if (offering.term === 'Research') {
      return 'Laboratory-based (arranged with supervisor)';
    }
    return 'Schedule TBA';
  }, [offering.meetings, offering.intensiveDates, offering.term]);

  const positionStyle = useMemo<React.CSSProperties>(() => {
    const cardWidth = 340;
    const estimatedHeight = 275;
    const gap = 10;
    const pad = 12;
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900;

    // Prefer right side of anchor; flip left if not enough space on right
    let left = anchorRect.right + gap;
    if (left + cardWidth + pad > vw) {
      left = anchorRect.left - cardWidth - gap;
    }
    if (left < pad) {
      left = Math.max(pad, Math.min(vw - cardWidth - pad, anchorRect.left));
    }

    // Align vertically near top of anchor, clamping safely inside viewport
    let top = anchorRect.top - 4;
    if (top + estimatedHeight + pad > vh) {
      top = Math.max(pad, vh - estimatedHeight - pad);
    }
    if (top < pad) {
      top = pad;
    }

    return {
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
      width: `${Math.min(cardWidth, vw - pad * 2)}px`,
    };
  }, [anchorRect]);

  const termLabel = offering.spansTerm
    ? `Terms ${offering.term} & ${offering.spansTerm}`
    : offering.term === 'Research'
    ? 'Year 1–2 Research'
    : `Term ${offering.term}`;

  return (
    <div
      className="course-hover-card"
      style={positionStyle}
      role="tooltip"
      aria-live="off"
    >
      <div className="hover-card-header">
        <div className="hover-card-badges">
          {isLockedRestricted ? (
            <span className="stamp-badge stamp-Opt">×Human Only</span>
          ) : (
            <span className={`stamp-badge stamp-${effDiv}`}>
              {DIVISION_META[effDiv].shortLabel}
            </span>
          )}
          <span className="code-mono hover-card-code">{offering.code}</span>
          <span className="lang-tag">
            {offering.credits} {offering.credits === 1 ? 'credit' : 'credits'}
          </span>
          <span className="lang-tag">{LANGUAGE_FULL[offering.language]}</span>
        </div>

        <h4 className="hover-card-title">{offering.title}</h4>
      </div>

      <div className="hover-card-body">
        <div className="hover-detail-row hover-detail-prof">
          <User size={14} strokeWidth={1.9} />
          <div>
            <span className="hover-detail-label">Professor</span>
            <span className="hover-detail-value">
              {offering.instructors || 'Faculty TBA'}
            </span>
          </div>
        </div>

        <div className="hover-detail-row">
          <Clock size={14} strokeWidth={1.75} />
          <div>
            <span className="hover-detail-label">Schedule</span>
            <span className="hover-detail-value code-mono">{scheduleSummary}</span>
          </div>
        </div>

        <div className="hover-detail-row">
          <CalendarDays size={14} strokeWidth={1.75} />
          <div>
            <span className="hover-detail-label">Term &amp; Room</span>
            <span className="hover-detail-value">
              {termLabel}
              {offering.room ? (
                <>
                  {' · '}
                  <MapPin
                    size={12}
                    strokeWidth={1.75}
                    style={{ verticalAlign: '-2px', marginRight: '2px' }}
                  />
                  {offering.room}
                </>
              ) : null}
            </span>
          </div>
        </div>

        <div className="hover-detail-row">
          <BookOpen size={14} strokeWidth={1.75} />
          <div style={{ width: '100%' }}>
            <span className="hover-detail-label">Division by Degree</span>
            <div className="hover-major-grid">
              {MAJORS.map((m) => {
                const rawDiv = offering.masterDiv[m];
                const isCurrent = m === activeMajor;
                return (
                  <span
                    key={m}
                    className={`hover-major-pill ${
                      isCurrent ? 'hover-major-pill-active' : ''
                    }`}
                  >
                    <strong>{m}</strong>:{' '}
                    <span className="code-mono">
                      {rawDiv ? DIVISION_META[rawDiv].shortLabel : '—'}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {(offering.jaistHuman || offering.coCreationAI || offering.alternateYear) && (
          <div className="hover-tags-row">
            {isLockedRestricted && (
              <span className="hover-tag-chip hover-tag-danger">
                <Lock size={11} strokeWidth={2} />
                JAIST×Human students only
              </span>
            )}
            {offering.jaistHuman && !isLockedRestricted && (
              <span className="hover-tag-chip">
                JAIST×Human
                {offering.jaistHuman.field
                  ? ` · ${offering.jaistHuman.field} (${offering.jaistHuman.kind})`
                  : ` · ${offering.jaistHuman.category.replace('Common-', '')}`}
              </span>
            )}
            {offering.coCreationAI && (
              <span className="hover-tag-chip">
                <Award size={11} strokeWidth={1.75} />
                Co-Creation AI Program
              </span>
            )}
            {offering.alternateYear && (
              <span className="hover-tag-chip">
                {offering.offeredIn2026
                  ? 'Offered in alternate years (Active 2026)'
                  : 'Alternate year (Not offered 2026)'}
              </span>
            )}
          </div>
        )}

        {offering.notes && (
          <div className="hover-note-box">
            <Info size={13} strokeWidth={1.75} style={{ flexShrink: 0, marginTop: '1px' }} />
            <span>{offering.notes}</span>
          </div>
        )}
      </div>
    </div>
  );
};
