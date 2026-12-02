import React, { useState, useEffect, useRef } from 'react';
import { useTraceStore } from '../../store/traceStore';
import {
  Volume2,
  VolumeX,
  Sparkles,
  BarChart2,
} from 'lucide-react';
import { ProfilerModal } from '../profiler/ProfilerModal';

export const WalkthroughExplainer: React.FC = () => {
  const { steps, currentIndex } = useTraceStore();
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [isProfilerOpen, setIsProfilerOpen] = useState(false);
  const prevIndexRef = useRef(currentIndex);

  const currentStep = steps[currentIndex] || null;

  // Generate intelligent explanation of the current step
  const explanation = React.useMemo(() => {
    if (!currentStep) return 'Press Play or Step forward to trace the algorithm execution.';

    if (currentStep.mutations && currentStep.mutations.length > 0) {
      const m = currentStep.mutations[0];
      if (m.description) return m.description;

      if (m.op === 'compare') {
        const idxStr = m.highlightIndices ? m.highlightIndices.join(' and ') : 'elements';
        return `Comparing values at index ${idxStr} to determine ordering.`;
      }
      if (m.op === 'swap') {
        const idxStr = m.highlightIndices ? m.highlightIndices.join(' and ') : 'elements';
        return `Condition met: swapping values at index ${idxStr} to adjust sequence.`;
      }
      if (m.op === 'set') {
        return `Writing updated value to array index or variable ${m.varName || ''}.`;
      }
      return `Executing ${m.op} operation on structure ${m.varName || ''}.`;
    }

    if (currentStep.event === 'call') {
      const frame = currentStep.callStack?.[currentStep.callStack.length - 1];
      const fn = frame?.name || 'function';
      return `Invoking stack frame '${fn}' at line ${currentStep.line}.`;
    }

    if (currentStep.event === 'return') {
      return `Exiting stack frame: returning control to parent caller at line ${currentStep.line}.`;
    }

    return `Executing statement on line ${currentStep.line}.`;
  }, [currentStep]);

  // Audio narration with Web Speech API
  useEffect(() => {
    if (!isAudioEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (prevIndexRef.current !== currentIndex && explanation) {
      window.speechSynthesis.cancel(); // cancel previous utterance
      const utterance = new SpeechSynthesisUtterance(explanation);
      utterance.rate = 1.15;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
    prevIndexRef.current = currentIndex;
  }, [currentIndex, isAudioEnabled, explanation]);

  const toggleAudio = () => {
    if (isAudioEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsAudioEnabled(!isAudioEnabled);
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '8px 14px',
          background: 'var(--surface-glass-strong)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid var(--border)',
          fontSize: 12,
          color: 'var(--text-primary)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
          <Sparkles size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {explanation}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {/* Audio narration button */}
          <button
            onClick={toggleAudio}
            title={isAudioEnabled ? 'Mute AI Audio Narration' : 'Enable AI Audio Narration'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 8px',
              borderRadius: 6,
              background: isAudioEnabled ? 'rgba(var(--accent-rgb), 0.2)' : 'var(--bg-tertiary)',
              border: `1px solid ${isAudioEnabled ? 'rgba(var(--accent-rgb), 0.4)' : 'var(--border)'}`,
              color: isAudioEnabled ? 'var(--accent)' : 'var(--text-secondary)',
              fontSize: 11,
              cursor: 'pointer',
            }}
          >
            {isAudioEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            <span>Voice</span>
          </button>

          {/* Profiler Modal trigger */}
          <button
            onClick={() => setIsProfilerOpen(true)}
            title="Open Empirical Runtime & Memory Profiler"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 10px',
              borderRadius: 6,
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
              fontSize: 11,
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            <BarChart2 size={13} style={{ color: '#2ed573' }} />
            <span>Profiler</span>
          </button>
        </div>
      </div>

      <ProfilerModal isOpen={isProfilerOpen} onClose={() => setIsProfilerOpen(false)} />
    </>
  );
};
