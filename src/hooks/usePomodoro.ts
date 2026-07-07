'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { db } from '@/lib/db/schema';
import type { PomodoroSession } from '@/types';

const POMODORO_MINUTES = 25;
const BREAK_MINUTES = 5;

export type PomodoroPhase = 'idle' | 'studying' | 'break' | 'completed';

export interface PomodoroState {
  phase: PomodoroPhase;
  secondsRemaining: number;
  topicId: string | null;
  sessionId: number | null;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function usePomodoro() {
  const [state, setState] = useState<PomodoroState>({
    phase: 'idle',
    secondsRemaining: POMODORO_MINUTES * 60,
    topicId: null,
    sessionId: null,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isPausedRef = useRef(false);

  // Clear any running interval.
  const clearTick = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Tick down every second while not paused.
  const startTick = useCallback(
    (onExpire: () => void) => {
      clearTick();
      intervalRef.current = setInterval(() => {
        if (isPausedRef.current) return;
        setState((prev) => {
          if (prev.secondsRemaining <= 1) {
            clearTick();
            onExpire();
            return { ...prev, secondsRemaining: 0 };
          }
          return { ...prev, secondsRemaining: prev.secondsRemaining - 1 };
        });
      }, 1000);
    },
    [clearTick],
  );

  // Transition to break phase when study timer expires.
  const handleStudyExpire = useCallback(() => {
    setState((prev) => ({
      ...prev,
      phase: 'break',
      secondsRemaining: BREAK_MINUTES * 60,
    }));
  }, []);

  // Transition to completed phase when break expires.
  const handleBreakExpire = useCallback(() => {
    setState((prev) => ({ ...prev, phase: 'completed', secondsRemaining: 0 }));
  }, []);

  // Watch phase changes to drive the tick.
  useEffect(() => {
    if (state.phase === 'studying') {
      isPausedRef.current = false;
      startTick(handleStudyExpire);
    } else if (state.phase === 'break') {
      isPausedRef.current = false;
      startTick(handleBreakExpire);
    } else {
      clearTick();
    }
    return clearTick;
  }, [state.phase, startTick, handleStudyExpire, handleBreakExpire, clearTick]);

  const start = useCallback(
    async (topicId: string) => {
      const session: Omit<PomodoroSession, 'id'> = {
        topicId,
        startedAt: new Date(),
        durationMinutes: POMODORO_MINUTES,
        exercisesAttempted: 0,
        correctCount: 0,
        status: 'active',
      };
      const sessionId = await db.sessions.add(session as PomodoroSession);
      setState({
        phase: 'studying',
        secondsRemaining: POMODORO_MINUTES * 60,
        topicId,
        sessionId: sessionId as number,
      });
    },
    [],
  );

  const pause = useCallback(() => {
    isPausedRef.current = true;
  }, []);

  const resume = useCallback(() => {
    isPausedRef.current = false;
  }, []);

  const abandon = useCallback(async () => {
    clearTick();
    if (state.sessionId !== null) {
      await db.sessions.update(state.sessionId, {
        status: 'abandoned',
        completedAt: new Date(),
      });
    }
    setState({
      phase: 'idle',
      secondsRemaining: POMODORO_MINUTES * 60,
      topicId: null,
      sessionId: null,
    });
  }, [state.sessionId, clearTick]);

  const complete = useCallback(async () => {
    clearTick();
    if (state.sessionId !== null) {
      await db.sessions.update(state.sessionId, {
        status: 'completed',
        completedAt: new Date(),
      });
    }
    setState({
      phase: 'idle',
      secondsRemaining: POMODORO_MINUTES * 60,
      topicId: null,
      sessionId: null,
    });
  }, [state.sessionId, clearTick]);

  const minutes = Math.floor(state.secondsRemaining / 60);
  const seconds = state.secondsRemaining % 60;
  const formattedTime = `${pad(minutes)}:${pad(seconds)}`;

  return { state, start, pause, resume, abandon, complete, formattedTime };
}
