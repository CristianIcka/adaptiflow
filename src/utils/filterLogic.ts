
import {Task, EmotionalState, AvailableTime, emotionalStateMapping, timeMapping, effortMapping, durationMapping } from '../types';

/**
 * Algoritmo principal de filtrado de tareas
 * Basado en el estado emocional y tiempo disponible
 */
export function filterTasks(
  tasks: Task[],
  emotionalState: EmotionalState,
  availableTime: AvailableTime
): Task[] {
  // 1. Filtrar solo tareas no completadas
  const incompleteTasks = tasks.filter(task => !task.completed);
  
  // 2. Convertir valores a números para comparación
  const emotionalCapacity = emotionalStateMapping[emotionalState];
  const availableMinutes = timeMapping[availableTime];
  
  // 3. Aplicar filtros
  const filteredTasks = incompleteTasks.filter(task => {
    const taskEffort = effortMapping[task.effort];
    const taskDuration = durationMapping[task.duration];
    
    // Regla 1: El esfuerzo debe ser ≤ capacidad emocional
    if (taskEffort > emotionalCapacity) return false;
    
    // Regla 2: La duración debe ser ≤ tiempo disponible
    if (taskDuration > availableMinutes) return false;
    
    return true;
  });
  
  // 4. Ordenar por prioridad
  return sortTasksByPriority(filteredTasks, emotionalState);
}

/**
 * Ordena tareas por prioridad según el estado emocional
 */
function sortTasksByPriority(tasks: Task[], emotionalState: EmotionalState): Task[] {
  return [...tasks].sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;
    
    // PUNTUACIÓN POR ESTADO EMOCIONAL
    // Baja energía: priorizar APRENDER sobre todo
    if (emotionalState === 'low') {
      if (a.category === 'LEARN') scoreA += 3;
      if (b.category === 'LEARN') scoreB += 3;
      if (a.category === 'IMPROVE') scoreA += 2;
      if (b.category === 'IMPROVE') scoreB += 2;
      if (a.category === 'DO') scoreA += 1;
      if (b.category === 'DO') scoreB += 1;
    }
    
    // Energía media: priorizar MEJORAR
    if (emotionalState === 'medium') {
      if (a.category === 'IMPROVE') scoreA += 3;
      if (b.category === 'IMPROVE') scoreB += 3;
      if (a.category === 'DO') scoreA += 2;
      if (b.category === 'DO') scoreB += 2;
      if (a.category === 'LEARN') scoreA += 1;
      if (b.category === 'LEARN') scoreB += 1;
    }
    
    // Alta energía: priorizar HACER
    if (emotionalState === 'high') {
      if (a.category === 'DO') scoreA += 3;
      if (b.category === 'DO') scoreB += 3;
      if (a.category === 'IMPROVE') scoreA += 2;
      if (b.category === 'IMPROVE') scoreB += 2;
      if (a.category === 'LEARN') scoreA += 1;
      if (b.category === 'LEARN') scoreB += 1;
    }
    
    // PUNTUACIÓN POR IMPACTO
    if (a.impact === 'critical') scoreA += 2;
    if (b.impact === 'critical') scoreB += 2;
    if (a.impact === 'development') scoreA += 1;
    if (b.impact === 'development') scoreB += 1;
    
    // PUNTUACIÓN POR ESFUERZO (menos esfuerzo = mejor para baja energía)
    const effortA = effortMapping[a.effort];
    const effortB = effortMapping[b.effort];
    if (emotionalState === 'low') {
      scoreA += (4 - effortA); // Invertir: bajo esfuerzo = mayor puntuación
      scoreB += (4 - effortB);
    } else {
      scoreA += effortA; // Alto esfuerzo = mayor puntuación para alta energía
      scoreB += effortB;
    }
    
    // PUNTUACIÓN POR DURACIÓN (consistente)
    const durationA = durationMapping[a.duration];
    const durationB = durationMapping[b.duration];
    scoreA += (durationA / 10); // Factor de escala
    scoreB += (durationB / 10);
    
    // Ordenar por puntuación total (mayor primero)
    if (scoreB !== scoreA) {
      return scoreB - scoreA;
    }
    
    // Desempate: más reciente primero
    return b.createdAt.getTime() - a.createdAt.getTime();
  });
}

/**
 * Obtiene sugerencia del día (la tarea más apropiada)
 */
export function getDailySuggestion(
  tasks: Task[],
  emotionalState: EmotionalState,
  availableTime: AvailableTime
): Task | null {
  const filtered = filterTasks(tasks, emotionalState, availableTime);
  return filtered.length > 0 ? filtered[0] : null;
}

/**
 * Valida si una tarea es adecuada para el estado actual
 */
export function isTaskSuitable(
  task: Task,
  emotionalState: EmotionalState,
  availableTime: AvailableTime
): boolean {
  const emotionalCapacity = emotionalStateMapping[emotionalState];
  const availableMinutes = timeMapping[availableTime];
  const taskEffort = effortMapping[task.effort];
  const taskDuration = durationMapping[task.duration];
  
  return taskEffort <= emotionalCapacity && taskDuration <= availableMinutes;
}