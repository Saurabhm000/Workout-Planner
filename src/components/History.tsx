import { useWorkoutStore } from '../store';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function History() {
    const { history } = useWorkoutStore();

    return (
        <div className="space-y-6 animate-in fade-in duration-500 pb-20">
            <div className="flex items-center gap-4">
                <Link to="/" className="p-2 bg-neutral-900 rounded-full hover:bg-neutral-800">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <h1 className="text-2xl font-bold">History</h1>
            </div>

            <div className="space-y-4">
                {history.length === 0 ? (
                    <div className="text-center text-neutral-500 py-10">
                        <p>No workouts completed yet.</p>
                        <p className="text-sm">Go crush one!</p>
                    </div>
                ) : (
                    history.map((record) => (
                        <div key={record.id} className="bg-neutral-900 rounded-xl p-4 border border-neutral-800">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-lg text-neutral-200">
                                    {/* We don't verify name in history type, but let's assume we can get it or just show Date */}
                                    Workout Completed
                                </h3>
                                <span className="text-xs text-neutral-500 font-mono">
                                    {new Date(record.date).toLocaleDateString()}
                                </span>
                            </div>

                            <div className="flex gap-4 text-sm text-neutral-400 mb-3">
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    {new Date(record.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {record.durationMinutes} min
                                </div>
                            </div>

                            <div className="space-y-1">
                                {record.exercises.map((ex) => (
                                    <div key={ex.id} className="text-sm flex justify-between">
                                        <span className="text-neutral-300">{ex.name}</span>
                                        <span className="text-neutral-500">{ex.sets.filter(s => s.completed).length} sets</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
