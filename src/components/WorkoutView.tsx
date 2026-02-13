import { useState, useEffect } from 'react';
import { useWorkoutStore } from '../store';
import { Exercise, Set } from '../types';
import { ChevronLeft, Check, Plus, Trash2, Timer } from 'lucide-react';
import clsx from 'clsx';

export default function WorkoutView({ onBack }: { onBack: () => void }) {
    const { activeWorkout, finishWorkout, updateExerciseSet, addSet, removeSet } = useWorkoutStore();
    const [elapsedTime, setElapsedTime] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setElapsedTime(prev => prev + 1);
        }, 60000); // Update every minute
        return () => clearInterval(timer);
    }, []);

    if (!activeWorkout) return null;

    const handleFinish = () => {
        finishWorkout(elapsedTime);
        onBack();
    };

    return (
        <div className="flex flex-col h-full bg-black animate-in slide-in-from-bottom duration-500 fixed inset-0 z-50 overflow-y-auto">

            {/* Header */}
            <div className="sticky top-0 bg-black/80 backdrop-blur-md p-4 flex justify-between items-center border-b border-neutral-800 z-10">
                <button onClick={onBack} className="p-2 hover:bg-neutral-800 rounded-lg">
                    <ChevronLeft className="w-6 h-6 text-neutral-400" />
                </button>
                <div className="text-center">
                    <h2 className="font-bold text-lg">{activeWorkout.name}</h2>
                    <div className="text-sm text-neutral-500 flex items-center justify-center gap-1">
                        <Timer className="w-3 h-3" />
                        {elapsedTime} min
                    </div>
                </div>
                <button
                    onClick={handleFinish}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold transition-colors"
                >
                    Finish
                </button>
            </div>

            {/* Exercises */}
            <div className="p-4 space-y-6 pb-32">
                {activeWorkout.exercises.map((exercise) => (
                    <ExerciseCard
                        key={exercise.id}
                        exercise={exercise}
                        onUpdateSet={(setId, updates) => updateExerciseSet(exercise.id, setId, updates)}
                        onAddSet={() => addSet(exercise.id)}
                        onRemoveSet={(setId) => removeSet(exercise.id, setId)}
                    />
                ))}
            </div>

        </div>
    );
}

function ExerciseCard({ exercise, onUpdateSet, onAddSet, onRemoveSet }: {
    exercise: Exercise;
    onUpdateSet: (id: string, updates: Partial<Set>) => void;
    onAddSet: () => void;
    onRemoveSet: (id: string) => void;
}) {
    return (
        <div className="bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800">
            <div className="p-4 bg-neutral-800/30 border-b border-neutral-800 flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-lg">{exercise.name}</h3>
                    <p className="text-sm text-neutral-500">{exercise.targetSets} sets × {exercise.targetReps}</p>
                </div>
            </div>

            <div className="p-2 space-y-2">
                <div className="grid grid-cols-10 gap-2 text-xs text-neutral-500 text-center px-2 mb-1">
                    <div className="col-span-1">Set</div>
                    <div className="col-span-3">kg</div>
                    <div className="col-span-3">Reps</div>
                    <div className="col-span-3">Done</div>
                </div>

                {exercise.sets.map((set, index) => (
                    <div key={set.id} className={clsx(
                        "grid grid-cols-10 gap-2 items-center p-2 rounded-lg transition-colors",
                        set.completed ? "bg-green-900/10" : "bg-neutral-800/20"
                    )}>
                        <div className="col-span-1 text-center font-mono text-neutral-400">{index + 1}</div>

                        <div className="col-span-3">
                            <input
                                type="number"
                                placeholder="0"
                                value={set.weight || ''}
                                onChange={(e) => onUpdateSet(set.id, { weight: Number(e.target.value) })}
                                className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-2 text-center focus:ring-1 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div className="col-span-3">
                            <input
                                type="number"
                                placeholder="0"
                                value={set.reps || ''}
                                onChange={(e) => onUpdateSet(set.id, { reps: Number(e.target.value) })}
                                className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-2 text-center focus:ring-1 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div className="col-span-3 flex justify-center gap-2">
                            <button
                                onClick={() => onUpdateSet(set.id, { completed: !set.completed })}
                                className={clsx(
                                    "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                                    set.completed ? "bg-green-500 text-white" : "bg-neutral-700 text-neutral-400 hover:bg-neutral-600"
                                )}
                            >
                                <Check className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => onRemoveSet(set.id)}
                                className="w-8 h-8 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500/20 flex items-center justify-center"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                ))}

                <button
                    onClick={onAddSet}
                    className="w-full py-2 flex items-center justify-center text-sm text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors mt-2"
                >
                    <Plus className="w-4 h-4 mr-1" /> Add Set
                </button>
            </div>
        </div>
    )
}
