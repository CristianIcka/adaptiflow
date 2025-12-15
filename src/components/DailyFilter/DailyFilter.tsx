import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Brain, Clock, Zap } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';
import { EmotionalState, AvailableTime } from '../../types';

export const DailyFilter: React.FC = () => {
  const [emotionalState, setEmotionalState] = useState<EmotionalState | null>(null);
  const [availableTime, setAvailableTime] = useState<AvailableTime | null>(null);
  const setDailyFilter = useTaskStore((state) => state.setDailyFilter);
  
  // SIN JSX EN OBJETOS - ESTO ES CLAVE
  const emotionalStateConfigs = [
    { value: 'low' as const, label: 'Baja Energía', iconType: 'brain' as const, color: 'bg-blue-100 text-blue-600' },
    { value: 'medium' as const, label: 'Energía Media', iconType: 'brain' as const, color: 'bg-green-100 text-green-600' },
    { value: 'high' as const, label: 'Alta Energía', iconType: 'zap' as const, color: 'bg-orange-100 text-orange-600' },
  ];
  
  const timeOptions = [
    { value: '30min' as const, label: '30 minutos' },
    { value: '1h' as const, label: '1 hora' },
    { value: '2h+' as const, label: '2+ horas' },
  ];
  
  const handleSubmit = () => {
    if (emotionalState && availableTime) {
      setDailyFilter({
        emotionalState,
        availableTime,
        date: new Date(),
      });
    }
  };
  
  const renderIcon = (type: 'brain' | 'zap' | 'clock') => {
    switch (type) {
      case 'brain': return <Brain className="w-5 h-5" />;
      case 'zap': return <Zap className="w-5 h-5" />;
      case 'clock': return <Clock className="w-5 h-5" />;
      default: return <Brain className="w-5 h-5" />;
    }
  };
  
  const isComplete = emotionalState && availableTime;
  
  return (
    <Card className="max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">¿Cómo te sientes hoy?</h2>
        <p className="text-gray-600">Selecciona tu estado para obtener tareas adecuadas</p>
      </div>
      
      <div className="space-y-6">
        <div>
          <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Estado emocional
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {emotionalStateConfigs.map((state) => (
              <button
                key={state.value}
                onClick={() => setEmotionalState(state.value)}
                className={`p-4 rounded-lg border-2 transition-all ${emotionalState === state.value ? 'border-blue-500 ' + state.color : 'border-gray-200 hover:border-gray-300'}`}
              >
                <div className="flex flex-col items-center gap-2">
                  {renderIcon(state.iconType)}
                  <span className="text-sm font-medium">{state.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Tiempo disponible
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {timeOptions.map((time) => (
              <button
                key={time.value}
                onClick={() => setAvailableTime(time.value)}
                className={`p-4 rounded-lg border-2 transition-all ${availableTime === time.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <div className="flex flex-col items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm font-medium">{time.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <Button
          onClick={handleSubmit}
          disabled={!isComplete}
          className="w-full py-3"
        >
          {isComplete ? 'Ver mis tareas sugeridas' : 'Selecciona ambas opciones'}
        </Button>
        
        {isComplete && (
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700 text-center">
              Mostrando tareas para: <span className="font-semibold">{emotionalState === 'low' ? 'Baja energía' : emotionalState === 'medium' ? 'Energía media' : 'Alta energía'}</span> con <span className="font-semibold">{availableTime === '30min' ? '30 minutos' : availableTime === '1h' ? '1 hora' : '2+ horas'}</span> disponibles
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};