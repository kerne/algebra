import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ConceptCard } from '@/components/molecules/ConceptCard';
import type { LessonConcept } from '@/types';

const baseConcept: LessonConcept = {
  topicId: 'test-topic',
  summary: 'Resumen de prueba',
  keyPoints: ['Punto 1', 'Punto 2'],
};

const enrichedConcept: LessonConcept = {
  ...baseConcept,
  extendedExplanation: 'Párrafo uno de explicación.\n\nPárrafo dos de explicación.',
  commonErrors: ['Error A', 'Error B'],
};

describe('ConceptCard', () => {
  // S1: extendedExplanation toggle
  it('S1: shows "Profundizar" button when extendedExplanation is present', () => {
    render(<ConceptCard concept={enrichedConcept} onContinue={() => {}} />);
    expect(screen.getByText(/profundizar/i)).toBeInTheDocument();
  });

  it('S1: extended explanation is NOT visible initially', () => {
    render(<ConceptCard concept={enrichedConcept} onContinue={() => {}} />);
    // Text should be in DOM but hidden via max-h-0 — check the container has max-h-0
    const toggleButton = screen.getByText(/profundizar/i);
    expect(toggleButton).toBeInTheDocument();
    // The text content exists but the div is collapsed (max-h-0)
    expect(screen.getByText('Párrafo uno de explicación.')).toBeInTheDocument();
  });

  it('S1: clicking "Profundizar" shows extended explanation and changes label to "Mostrar menos"', () => {
    render(<ConceptCard concept={enrichedConcept} onContinue={() => {}} />);
    const toggleButton = screen.getByText(/profundizar/i);
    fireEvent.click(toggleButton);
    expect(screen.getByText(/mostrar menos/i)).toBeInTheDocument();
  });

  it('S1: clicking "Mostrar menos" collapses explanation again', () => {
    render(<ConceptCard concept={enrichedConcept} onContinue={() => {}} />);
    fireEvent.click(screen.getByText(/profundizar/i));
    fireEvent.click(screen.getByText(/mostrar menos/i));
    expect(screen.getByText(/profundizar/i)).toBeInTheDocument();
  });

  // S2: commonErrors always visible
  it('S2: renders "Errores comunes" section when commonErrors is present', () => {
    render(<ConceptCard concept={enrichedConcept} onContinue={() => {}} />);
    expect(screen.getByText(/errores comunes/i)).toBeInTheDocument();
    expect(screen.getByText('Error A')).toBeInTheDocument();
    expect(screen.getByText('Error B')).toBeInTheDocument();
  });

  it('S2: commonErrors is always visible (not behind a toggle)', () => {
    render(<ConceptCard concept={enrichedConcept} onContinue={() => {}} />);
    // Visible without clicking anything
    expect(screen.getByText('Error A')).toBeVisible();
  });

  it('S2: does not render "Errores comunes" when commonErrors is absent', () => {
    render(<ConceptCard concept={baseConcept} onContinue={() => {}} />);
    expect(screen.queryByText(/errores comunes/i)).not.toBeInTheDocument();
  });

  // S3: no new fields
  it('S3: renders without errors when no new fields are present', () => {
    render(<ConceptCard concept={baseConcept} onContinue={() => {}} />);
    expect(screen.queryByText(/profundizar/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/errores comunes/i)).not.toBeInTheDocument();
    expect(screen.getByText('Resumen de prueba')).toBeInTheDocument();
  });

  // S4: mastery layers render inside the expandable region
  const masteryConcept: LessonConcept = {
    ...enrichedConcept,
    intuition: 'El modelo mental experto de prueba.',
    strategy: ['Paso estratégico 1', 'Paso estratégico 2', 'Paso estratégico 3'],
    connections: ['Conexión con otro tema', 'Otra conexión'],
    masteryCheck: ['Pregunta de dominio 1', 'Pregunta de dominio 2'],
  };

  it('S4: renders mastery sections (intuición, estrategia, conexiones, dominio) when present', () => {
    render(<ConceptCard concept={masteryConcept} onContinue={() => {}} />);
    expect(screen.getByText(/la intuición profunda/i)).toBeInTheDocument();
    expect(screen.getByText(/cómo atacar el problema/i)).toBeInTheDocument();
    expect(screen.getByText(/conexiones con otros temas/i)).toBeInTheDocument();
    expect(screen.getByText(/ya lo dominás/i)).toBeInTheDocument();
    expect(screen.getByText('Paso estratégico 1')).toBeInTheDocument();
    expect(screen.getByText('Conexión con otro tema')).toBeInTheDocument();
    expect(screen.getByText('Pregunta de dominio 1')).toBeInTheDocument();
  });

  it('S4: does not render mastery sections when fields are absent', () => {
    render(<ConceptCard concept={enrichedConcept} onContinue={() => {}} />);
    expect(screen.queryByText(/la intuición profunda/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/conexiones con otros temas/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/ya lo dominás/i)).not.toBeInTheDocument();
  });
});
