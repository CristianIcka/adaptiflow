import React from 'react';
import { Card } from '../common/Card';
import { Trophy } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';

export const VictoryNotification: React.FC = () => {
  const todaysVictory = useTaskStore((state) => state.getTodaysVictory());
  
  if (!todaysVictory) return null;
  
  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md">
      <Card className="shadow-lg border-2 border-yellow-200 p-4">
        <div className="flex items-center gap-3">
          <Trophy className="w-6 h-6 text-yellow-600" />
          <div>
            <h3 className="font-bold text-gray-800">¡Victoria del Día!</h3>
            <p className="text-sm text-gray-600">Completaste: {todaysVictory.taskTitle}</p>
          </div>
        </div>
      </Card>
    </div>
  );
};