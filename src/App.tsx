import { DailyFilter } from './components/DailyFilter/DailyFilter';
import { TaskInput } from './components/TaskInput/TaskInput';
import { TaskList } from './components/TaskList/TaskList';
import { VictoryNotification } from './components/VictoryNotification/VictoryNotification';
import { InstallPWA } from './components/InstallPWA';
import { useTaskStore } from './store/useTaskStore';

function App() {
  const tasks = useTaskStore((state) => state.tasks);
  const victories = useTaskStore((state) => state.victories);
  
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  
  return (
    <>
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-8">
            <div className="text-center mb-4">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                AdaptiFlow
              </h1>
              <p className="text-gray-600 text-lg">
                Gestor de Desarrollo Personal Adaptativo
              </p>
            </div>
            
            {/* Estadísticas */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-6">
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-blue-600">{totalTasks}</p>
                <p className="text-xs text-gray-600">Tareas totales</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-green-600">{completedTasks}</p>
                <p className="text-xs text-gray-600">Completadas</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-purple-600">{victories.length}</p>
                <p className="text-xs text-gray-600">Victorias</p>
              </div>
            </div>
          </header>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Columna izquierda - Filtro diario */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <DailyFilter />
              </div>
            </div>
            
            {/* Columna central - Tareas */}
            <div className="lg:col-span-2 space-y-8">
              {/* Input de tareas */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Banco de Tareas
                </h2>
                <TaskInput />
              </div>
              
              {/* Lista de tareas */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Tareas Sugeridas
                </h2>
                <TaskList />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Notificación de victoria */}
      <VictoryNotification />
      
      {/* Botón de instalación PWA */}
      <InstallPWA />
    </>
  );
}

export default App;