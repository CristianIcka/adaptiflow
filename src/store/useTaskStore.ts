import { create } from 'zustand';
import type { Task, DailyFilter, Victory } from '../types';

interface TaskStore {

  // Estado
  tasks: Task[];
  dailyFilter: DailyFilter | null;
  victories: Victory[];
  
  // Acciones para tareas
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskCompletion: (id: string) => void;
  
  // Acciones para filtro diario
  setDailyFilter: (filter: DailyFilter) => void;
  clearDailyFilter: () => void;
  
  // Acciones para victorias
  addVictory: (victory: Omit<Victory, 'id'>) => void;
  clearVictories: () => void;
  
  // Selectores computados
  getFilteredTasks: () => Task[];
  getTodaysVictory: () => Victory | undefined;
}

// Función para generar IDs únicos
const generateId = () => `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useTaskStore = create<TaskStore>((set, get) => ({
  // Estado inicial
  tasks: [
    // ========== PRIMERAS 4 TAREAS ORIGINALES ==========
    {
      id: 'task_1',
      title: 'Leer documentación de React',
      description: 'Repasar hooks y context API',
      category: 'LEARN',
      effort: 'low',
      duration: '30m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_2',
      title: 'Ejercicio de 20 minutos',
      description: 'Rutina de ejercicios en casa',
      category: 'DO',
      effort: 'medium',
      duration: '30m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_3',
      title: 'Practicar inglés 30 minutos',
      description: 'Escuchar podcast en inglés',
      category: 'IMPROVE',
      effort: 'low',
      duration: '30m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_4',
      title: 'Planificar semana de trabajo',
      description: 'Definir objetivos y tareas prioritarias',
      category: 'DO',
      effort: 'high',
      duration: '60m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },

    // ========== BAJA ENERGÍA + 30min ==========
    {
      id: 'task_5',
      title: 'Meditar 10 minutos',
      description: 'Sesión de mindfulness o respiración consciente',
      category: 'IMPROVE',
      effort: 'low',
      duration: '30m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_6',
      title: 'Leer artículo corto',
      description: 'Leer sobre un tema de interés profesional',
      category: 'LEARN',
      effort: 'low',
      duration: '30m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_7',
      title: 'Organizar escritorio',
      description: 'Limpiar y ordenar espacio de trabajo',
      category: 'DO',
      effort: 'low',
      duration: '30m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_8',
      title: 'Escuchar podcast educativo',
      description: 'Aprender algo nuevo de forma pasiva',
      category: 'LEARN',
      effort: 'low',
      duration: '30m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },

    // ========== BAJA ENERGÍA + 1h ==========
    {
      id: 'task_9',
      title: 'Curso online básico',
      description: 'Avanzar en un curso de plataforma educativa',
      category: 'LEARN',
      effort: 'low',
      duration: '60m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_10',
      title: 'Planificación semanal',
      description: 'Organizar tareas y objetivos para la semana',
      category: 'DO',
      effort: 'medium',
      duration: '60m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_11',
      title: 'Lectura profunda',
      description: 'Leer capítulo de libro técnico o de desarrollo personal',
      category: 'LEARN',
      effort: 'low',
      duration: '60m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_12',
      title: 'Revisar finanzas personales',
      description: 'Actualizar gastos e ingresos del mes',
      category: 'IMPROVE',
      effort: 'medium',
      duration: '60m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },

    // ========== BAJA ENERGÍA + 2h+ ==========
    {
      id: 'task_13',
      title: 'Maratón de aprendizaje',
      description: 'Varios módulos de un curso continuo',
      category: 'LEARN',
      effort: 'low',
      duration: '120m+',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_14',
      title: 'Proyecto personal simple',
      description: 'Trabajar en proyecto creativo o hobby',
      category: 'DO',
      effort: 'medium',
      duration: '120m+',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_15',
      title: 'Investigar tema nuevo',
      description: 'Búsqueda profunda sobre tema de interés',
      category: 'LEARN',
      effort: 'low',
      duration: '120m+',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_16',
      title: 'Organización digital',
      description: 'Limpiar correos, archivos y carpetas digitales',
      category: 'DO',
      effort: 'medium',
      duration: '120m+',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },

    // ========== ENERGÍA MEDIA + 30min ==========
    {
      id: 'task_17',
      title: 'Ejercicio rápido',
      description: 'Rutina de 20-25 minutos de ejercicio',
      category: 'IMPROVE',
      effort: 'medium',
      duration: '30m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_18',
      title: 'Practicar habilidad específica',
      description: 'Ejercicios focales en habilidad profesional',
      category: 'IMPROVE',
      effort: 'medium',
      duration: '30m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_19',
      title: 'Revisar código propio',
      description: 'Refactorizar o mejorar código existente',
      category: 'IMPROVE',
      effort: 'medium',
      duration: '30m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_20',
      title: 'Responder emails importantes',
      description: 'Gestionar correos pendientes críticos',
      category: 'DO',
      effort: 'medium',
      duration: '30m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },

    // ========== ENERGÍA MEDIA + 1h ==========
    {
      id: 'task_21',
      title: 'Sesión de pair programming',
      description: 'Trabajar con colega en problema técnico',
      category: 'IMPROVE',
      effort: 'medium',
      duration: '60m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_22',
      title: 'Desarrollo de feature pequeña',
      description: 'Implementar funcionalidad específica',
      category: 'DO',
      effort: 'medium',
      duration: '60m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_23',
      title: 'Estudio técnico profundo',
      description: 'Profundizar en concepto técnico complejo',
      category: 'LEARN',
      effort: 'medium',
      duration: '60m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_24',
      title: 'Revisión de documentación',
      description: 'Actualizar o crear documentación técnica',
      category: 'DO',
      effort: 'medium',
      duration: '60m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },

    // ========== ENERGÍA MEDIA + 2h+ ==========
    {
      id: 'task_25',
      title: 'Proyecto complejo',
      description: 'Avanzar en proyecto con múltiples componentes',
      category: 'DO',
      effort: 'medium',
      duration: '120m+',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_26',
      title: 'Curso avanzado',
      description: 'Módulos complejos de curso especializado',
      category: 'LEARN',
      effort: 'medium',
      duration: '120m+',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_27',
      title: 'Optimización de sistemas',
      description: 'Mejorar rendimiento de aplicación o proceso',
      category: 'IMPROVE',
      effort: 'medium',
      duration: '120m+',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_28',
      title: 'Plan estratégico',
      description: 'Desarrollar plan a mediano plazo',
      category: 'DO',
      effort: 'medium',
      duration: '120m+',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },

    // ========== ALTA ENERGÍA + 30min ==========
    {
      id: 'task_29',
      title: 'Ejercicio intenso',
      description: 'Rutina HIIT o entrenamiento fuerte',
      category: 'IMPROVE',
      effort: 'high',
      duration: '30m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_30',
      title: 'Solución de bug crítico',
      description: 'Enfocarse en problema urgente',
      category: 'DO',
      effort: 'high',
      duration: '30m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_31',
      title: 'Presentación rápida',
      description: 'Preparar pitch o presentación ejecutiva',
      category: 'DO',
      effort: 'high',
      duration: '30m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_32',
      title: 'Análisis rápido de datos',
      description: 'Extraer insights de dataset',
      category: 'DO',
      effort: 'high',
      duration: '30m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },

    // ========== ALTA ENERGÍA + 1h ==========
    {
      id: 'task_33',
      title: 'Sesión de brainstorming',
      description: 'Generar ideas creativas para proyecto',
      category: 'DO',
      effort: 'high',
      duration: '60m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_34',
      title: 'Implementación compleja',
      description: 'Codificar solución técnica desafiante',
      category: 'DO',
      effort: 'high',
      duration: '60m',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_35',
      title: 'Aprendizaje acelerado',
      description: 'Absorber concepto técnico complejo rápidamente',
      category: 'LEARN',
      effort: 'high',
      duration: '60m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_36',
      title: 'Mentoría intensiva',
      description: 'Sesión profunda de enseñanza o guía',
      category: 'IMPROVE',
      effort: 'high',
      duration: '60m',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },

    // ========== ALTA ENERGÍA + 2h+ ==========
    {
      id: 'task_37',
      title: 'Maratón de desarrollo',
      description: 'Sesión extendida de programación',
      category: 'DO',
      effort: 'high',
      duration: '120m+',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_38',
      title: 'Diseño de arquitectura',
      description: 'Planificar sistema complejo desde cero',
      category: 'DO',
      effort: 'high',
      duration: '120m+',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_39',
      title: 'Investigación profunda',
      description: 'Estudio exhaustivo de tecnología nueva',
      category: 'LEARN',
      effort: 'high',
      duration: '120m+',
      impact: 'development',
      completed: false,
      createdAt: new Date(),
    },
    {
      id: 'task_40',
      title: 'Resolución de problema mayor',
      description: 'Abordar desafío complejo de negocio',
      category: 'DO',
      effort: 'high',
      duration: '120m+',
      impact: 'critical',
      completed: false,
      createdAt: new Date(),
    },
  ],
  dailyFilter: null,
  victories: [],
  
  // Acciones para tareas
  addTask: (taskData) => set((state) => ({
    tasks: [
      ...state.tasks,
      {
        ...taskData,
        id: generateId(),
        createdAt: new Date(),
        completed: false,
      },
    ],
  })),
  
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    ),
  })),
  
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter((task) => task.id !== id),
  })),
  
  toggleTaskCompletion: (id) => set((state) => {
    const task = state.tasks.find(t => t.id === id);
    if (!task) return state;
    
    const updatedTasks = state.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date() : undefined } : t
    );
    
    // Si se completó la tarea, agregar victoria
    if (!task.completed && task.completedAt) {
      const victory: Omit<Victory, 'id'> = {
        taskId: task.id,
        taskTitle: task.title,
        date: new Date(),
        timeSpent: task.duration,
        impact: task.impact,
      };
      
      return {
        tasks: updatedTasks,
        victories: [...state.victories, { ...victory, id: generateId() }],
      };
    }
    
    return { tasks: updatedTasks };
  }),
  
  // Acciones para filtro diario
  setDailyFilter: (filter) => set({ dailyFilter: filter }),
  clearDailyFilter: () => set({ dailyFilter: null }),
  
  // Acciones para victorias
  addVictory: (victoryData) => set((state) => ({
    victories: [
      ...state.victories,
      { ...victoryData, id: generateId() },
    ],
  })),
  
  clearVictories: () => set({ victories: [] }),
  
  // Selector para tareas filtradas (se implementará luego con la lógica)
  getFilteredTasks: () => {
    const { tasks, dailyFilter } = get();
    
    if (!dailyFilter) return tasks.filter(t => !t.completed);
    
    // Por ahora, devolver todas las tareas no completadas
    // La lógica de filtrado se implementará en utils/filterLogic.ts
    return tasks.filter(t => !t.completed);
  },
  
  // Selector para la victoria de hoy
  getTodaysVictory: () => {
    const { victories } = get();
    const today = new Date().toDateString();
    return victories.find(v => new Date(v.date).toDateString() === today);
  },  
}
)
);

