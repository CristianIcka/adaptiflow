import React from 'react';
import { Card } from '../common/Card';
import { Zap, Coffee, Sun, Battery } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';

export const QuickSuggestions: React.FC = () => {
  const setDailyFilter = useTaskStore((state) => state.setDailyFilter);
  
  const quickFilters = [
    {
      title: 'Mañana tranquila',
      description: 'Tareas simples para empezar el día',
      emotionalState: 'low' as const,
      availableTime: '30min' as const,
      icon: <Coffee className="w-6 h-6" />,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
    },
    {
      title: 'Sesión productiva',
      description: 'Enfoque moderado para progresar',
      emotionalState: 'medium' as const,
      availableTime: '1h' as const,
      icon: <Sun className="w-6 h-6" />,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
    },
    {
      title: 'Maratón de enfoque',
      description: 'Alta productividad por tiempo extendido',
      emotionalState: 'high' as const,
      availableTime: '2h+' as const,
      icon: <Zap className="w-6 h-6" />,
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-700',
    },
  ];
  
  const handleQuickSelect = (emotionalState: any, availableTime: any) => {
    setDailyFilter({
      emotionalState,
      availableTime,
      date: new Date(),
    });
  };
  
  const getEnergyLabel = (energy: string) => {
    switch (energy) {
      case 'low': return 'Baja energía';
      case 'medium': return 'Energía media';
      case 'high': return 'Alta energía';
      default: return '';
    }
  };
  
  const getTimeLabel = (time: string) => {
    switch (time) {
      case '30min': return '30 min';
      case '1h': return '1 hora';
      case '2h+': return '2+ horas';
      default: return '';
    }
  };
  
  return (
    <Card className="mt-8">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Zap className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Modos rápidos</h3>
            <p className="text-sm text-gray-600">Selecciona según tu momento del día</p>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        {quickFilters.map((filter, index) => (
          <button
            key={index}
            onClick={() => handleQuickSelect(filter.emotionalState, filter.availableTime)}
            className={`
              w-full p-4 rounded-xl border-2 transition-all duration-200
              hover:scale-[1.02] hover:shadow-md active:scale-[0.99]
              ${filter.bgColor} ${filter.borderColor}
              hover:border-blue-400
              text-left
              flex items-start gap-4
            `}
          >
            <div className={`p-3 rounded-lg ${filter.textColor} bg-white`}>
              {filter.icon}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-gray-800 text-lg">{filter.title}</h4>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${filter.textColor} bg-white`}>
                    {getTimeLabel(filter.availableTime)}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-600 mb-3">{filter.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Battery className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">
                    {getEnergyLabel(filter.emotionalState)}
                  </span>
                </div>
                
                <div className="flex items-center gap-1 text-blue-600 font-medium">
                  <span className="text-sm">Aplicar</span>
                  <span className="text-lg">→</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Baja energía = Tareas simples</span>
          </div>
          <div className="hidden sm:block text-gray-400">•</div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Energía media = Desarrollo</span>
          </div>
          <div className="hidden sm:block text-gray-400">•</div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span>Alta energía = Proyectos</span>
          </div>
        </div>
      </div>
    </Card>
  );
};