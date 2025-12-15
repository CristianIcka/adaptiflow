// src/types/index.ts - VERSIÓN CORREGIDA
// import { EmotionalState, AvailableTime } from '@types';
// Tipos para el estado emocional
export type EmotionalState = 'high' | 'medium' | 'low';

// Tipos para el tiempo disponible
export type AvailableTime = '30min' | '1h' | '2h+';

// Tipos para categorías de tareas
export type TaskCategory = 'LEARN' | 'IMPROVE' | 'DO';

// Tipos para esfuerzo
export type EffortLevel = 'low' | 'medium' | 'high';

// Tipos para duración
export type TaskDuration = '30m' | '60m' | '120m+';

// Tipos para impacto
export type ImpactLevel = 'critical' | 'development' | null;

// Interface para tareas
export interface Task {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  effort: EffortLevel;
  duration: TaskDuration;
  impact?: ImpactLevel;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
}

// Interface para filtro diario
export interface DailyFilter {
  emotionalState: EmotionalState;
  availableTime: AvailableTime;
  date: Date;
}

// Interface para victoria
export interface Victory {
  id: string;
  taskId: string;
  taskTitle: string;
  date: Date;
  timeSpent: string;
  impact?: ImpactLevel;
}

// Mapeos para la lógica del algoritmo
export const emotionalStateMapping: Record<EmotionalState, number> = {
  low: 1,
  medium: 2,
  high: 3
};

export const timeMapping: Record<AvailableTime, number> = {
  '30min': 30,
  '1h': 60,
  '2h+': 120
};

export const effortMapping: Record<EffortLevel, number> = {
  low: 1,
  medium: 2,
  high: 3
};

export const durationMapping: Record<TaskDuration, number> = {
  '30m': 30,
  '60m': 60,
  '120m+': 120
};