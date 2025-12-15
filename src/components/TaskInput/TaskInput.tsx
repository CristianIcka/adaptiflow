import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Plus, X } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { TaskCategory, EffortLevel, TaskDuration, ImpactLevel } from '../../types';

export const TaskInput: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TaskCategory>('DO');
  const [effort, setEffort] = useState<EffortLevel>('medium');
  const [duration, setDuration] = useState<TaskDuration>('60m');
  const [impact, setImpact] = useState<ImpactLevel>(null);
  
  const addTask = useTaskStore((state) => state.addTask);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;
    
    addTask({
      title: title.trim(),
      description: description.trim() || undefined,
      category,
      effort,
      duration,
      impact,
    });
    
    // Reset form
    setTitle('');
    setDescription('');
    setCategory('DO');
    setEffort('medium');
    setDuration('60m');
    setImpact(null);
    setIsFormOpen(false);
  };
  
  // CONFIGURACIONES SIN JSX DENTRO
  const categoryConfigs = [
    { value: 'LEARN' as const, label: 'Aprender', color: 'bg-purple-100 text-purple-700' },
    { value: 'IMPROVE' as const, label: 'Mejorar', color: 'bg-blue-100 text-blue-700' },
    { value: 'DO' as const, label: 'Hacer', color: 'bg-green-100 text-green-700' },
  ];
  
  const effortLevels = [
    { value: 'low' as const, label: 'Bajo' },
    { value: 'medium' as const, label: 'Medio' },
    { value: 'high' as const, label: 'Alto' },
  ];
  
  const durations = [
    { value: '30m' as const, label: '30 min' },
    { value: '60m' as const, label: '60 min' },
    { value: '120m+' as const, label: '120+ min' },
  ];
  
  const impacts = [
    { value: null as ImpactLevel, label: 'Sin impacto específico' },
    { value: 'critical' as const, label: 'Crítico' },
    { value: 'development' as const, label: 'Desarrollo' },
  ];
  
  if (!isFormOpen) {
    return (
      <Card>
        <button
          onClick={() => setIsFormOpen(true)}
          className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium text-gray-700">Agregar nueva tarea</span>
        </button>
      </Card>
    );
  }
  
  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">Nueva Tarea</h3>
          <button
            type="button"
            onClick={() => setIsFormOpen(false)}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Título *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Ej: Estudiar React hooks"
            required
          />
        </div>
        
        {/* Descripción */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción (opcional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            rows={2}
            placeholder="Ej: Revisar documentación oficial"
          />
        </div>
        
        {/* Categoría */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Categoría *
          </label>
          <div className="grid grid-cols-3 gap-2">
            {categoryConfigs.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`p-3 rounded-lg border-2 transition-all ${category === cat.value ? `border-blue-500 ${cat.color}` : 'border-gray-200 hover:border-gray-300'}`}
              >
                <span className="text-sm font-medium">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {/* Esfuerzo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Esfuerzo *
            </label>
            <select
              value={effort}
              onChange={(e) => setEffort(e.target.value as EffortLevel)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {effortLevels.map((level) => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>
          </div>
          
          {/* Duración */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duración *
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value as TaskDuration)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {durations.map((dur) => (
                <option key={dur.value} value={dur.value}>
                  {dur.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Impacto */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Impacto (opcional)
          </label>
          <select
            value={impact || ''}
            onChange={(e) => setImpact(e.target.value as ImpactLevel)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {impacts.map((imp, index) => (
              <option key={index} value={imp.value || ''}>
                {imp.label}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex gap-3">
          <Button type="submit" className="flex-1">
            <Plus className="w-4 h-4 mr-2" />
            Agregar Tarea
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsFormOpen(false)}
            className="flex-1"
          >
            Cancelar
          </Button>
        </div>
      </form>
    </Card>
  );
};