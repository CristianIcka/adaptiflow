import React from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Check, Brain, Target } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { filterTasks } from '../../utils/filterLogic';
import { TaskCategory, EffortLevel } from '../../types';

// Importa los íconos que necesitas
import { 
  BookOpen, 
  TrendingUp, 
  CheckCircle, 
  Clock as ClockIcon,
  Zap 
} from 'lucide-react';

export const TaskList: React.FC = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const dailyFilter = useTaskStore((state) => state.dailyFilter);
  const toggleTaskCompletion = useTaskStore((state) => state.toggleTaskCompletion);
  
  // Filtrar tareas usando la lógica
  const filteredTasks = dailyFilter
    ? filterTasks(tasks, dailyFilter.emotionalState, dailyFilter.availableTime)
    : tasks.filter(task => !task.completed);
  
  // En lugar de funciones que retornan JSX, usa objetos o componentes
  const getCategoryConfig = (category: TaskCategory) => {
    switch (category) {
      case 'LEARN': return {
        icon: <BookOpen className="w-4 h-4" />,
        label: 'Aprender',
        color: 'bg-purple-100 text-purple-700'
      };
      case 'IMPROVE': return {
        icon: <TrendingUp className="w-4 h-4" />,
        label: 'Mejorar',
        color: 'bg-blue-100 text-blue-700'
      };
      case 'DO': return {
        icon: <CheckCircle className="w-4 h-4" />,
        label: 'Hacer',
        color: 'bg-green-100 text-green-700'
      };
      default: return {
        icon: <Target className="w-4 h-4" />,
        label: 'General',
        color: 'bg-gray-100 text-gray-700'
      };
    }
  };
  
  const getEffortColor = (effort: EffortLevel) => {
    switch (effort) {
      case 'low': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'high': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };
  
  const getDurationConfig = (duration: string) => {
    switch (duration) {
      case '30m': return {
        icon: <ClockIcon className="w-3 h-3" />,
        label: '30 min'
      };
      case '60m': return {
        icon: <ClockIcon className="w-3.5 h-3.5" />,
        label: '60 min'
      };
      case '120m+': return {
        icon: <ClockIcon className="w-4 h-4" />,
        label: '120+ min'
      };
      default: return {
        icon: <ClockIcon className="w-3 h-3" />,
        label: duration
      };
    }
  };
  
  if (!dailyFilter) {
    return (
      <Card>
        <div className="text-center py-8">
          <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            Primero, configura tu día
          </h3>
          <p className="text-gray-500 mb-4">
            Selecciona tu estado emocional y tiempo disponible para ver tareas sugeridas
          </p>
        </div>
      </Card>
    );
  }
  
  if (filteredTasks.length === 0) {
    return (
      <Card>
        <div className="text-center py-8">
          <Zap className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            ¡No hay tareas disponibles!
          </h3>
          <p className="text-gray-500 mb-4">
            Agrega más tareas o ajusta tu filtro para ver sugerencias
          </p>
          <Button variant="outline">
            Agregar Nueva Tarea
          </Button>
        </div>
      </Card>
    );
  }
  
  return (
    <div className="space-y-4">
      <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-blue-700">
              <span className="font-semibold">
                {dailyFilter.emotionalState === 'low' ? 'Baja energía' : 
                 dailyFilter.emotionalState === 'medium' ? 'Energía media' : 'Alta energía'}
              </span> •{' '}
              <span className="font-semibold">
                {dailyFilter.availableTime === '30min' ? '30 min' : 
                 dailyFilter.availableTime === '1h' ? '1 hora' : '2+ horas'}
              </span>
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Mostrando {filteredTasks.length} tarea{filteredTasks.length !== 1 ? 's' : ''} adecuada{filteredTasks.length !== 1 ? 's' : ''} para tu estado
            </p>
          </div>
          {filteredTasks.length > 0 && (
            <div className="text-right">
              <p className="text-sm font-medium text-blue-700">Recomendación del día:</p>
              <p className="text-xs text-blue-600 truncate max-w-[150px]">{filteredTasks[0].title}</p>
            </div>
          )}
        </div>
      </div>
      
      {filteredTasks.map((task) => {
        const categoryConfig = getCategoryConfig(task.category);
        const durationConfig = getDurationConfig(task.duration);
        const effortColor = getEffortColor(task.effort);
        
        return (
          <Card key={task.id} className="hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <button
                    onClick={() => toggleTaskCompletion(task.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-500'}`}
                  >
                    {task.completed && <Check className="w-4 h-4 text-white" />}
                  </button>
                  
                  <div>
                    <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${categoryConfig.color}`}>
                    {categoryConfig.icon}
                    {categoryConfig.label}
                  </span>
                  
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${effortColor}`}>
                    <Brain className="w-3 h-3" />
                    {task.effort === 'low' ? 'Bajo esfuerzo' : task.effort === 'medium' ? 'Medio esfuerzo' : 'Alto esfuerzo'}
                  </span>
                  
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    {durationConfig.icon}
                    {durationConfig.label}
                  </span>
                  
                  {task.impact && (
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${task.impact === 'critical' ? 'bg-red-100 text-red-700' : 'bg-indigo-100 text-indigo-700'}`}>
                      <Target className="w-3 h-3" />
                      {task.impact === 'critical' ? 'Crítico' : 'Desarrollo'}
                    </span>
                  )}
                </div>
              </div>
              
              <Button
                onClick={() => toggleTaskCompletion(task.id)}
                variant={task.completed ? "outline" : "primary"}
                size="sm"
                className="ml-4"
              >
                {task.completed ? 'Hecho' : 'Completar'}
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
};