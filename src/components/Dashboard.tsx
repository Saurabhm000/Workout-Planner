import { useUserStore, useWorkoutStore } from '../store';
import { PlayCircle, Calendar, Settings, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Workout } from '../types';

export default function Dashboard({ onStartWorkout }: { onStartWorkout: (workout: Workout) => void }) {
    const { profile, resetProfile } = useUserStore();
    const { currentPlan, history } = useWorkoutStore();

    const workoutsCompleted = history.filter(h => {
        const date = new Date(h.date);
        const now = new Date();
        // Check if same week (simple check)
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(now.getDate() - 7);
        return date > oneWeekAgo;
    }).length;

    return (
        <div className="space-y-6 pb-20 animate-in fade-in duration-500">

            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Hello, {profile?.name}</h1>
                    <p className="text-neutral-400 text-sm">Let's crush it this week.</p>
                </div>
                <div className="flex gap-2">
                    <Link to="/history" className="p-2 bg-neutral-900 rounded-full hover:bg-neutral-800 transition-colors" title="History">
                        <Calendar className="w-5 h-5 text-neutral-400" />
                    </Link>
                    <button onClick={resetProfile} className="p-2 bg-neutral-900 rounded-full hover:bg-neutral-800 transition-colors" title="Settings">
                        <Settings className="w-5 h-5 text-neutral-400" />
                    </button>
                </div>
            </div>

            {/* Progress Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-blue-200 text-sm font-medium">Weekly Progress</p>
                        <h2 className="text-3xl font-bold mt-1">{workoutsCompleted} / {profile?.daysPerWeek}</h2>
                    </div>
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                        <Trophy className="w-6 h-6 text-white" />
                    </div>
                </div>
                <div className="w-full bg-blue-950/30 rounded-full h-2 overflow-hidden">
                    <div
                        className="bg-white h-full rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min((workoutsCompleted / (profile?.daysPerWeek || 1)) * 100, 100)}%` }}
                    />
                </div>
            </div>

            {/* Workout Plan */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-neutral-200">Your Plan</h3>
                {currentPlan.map((workout) => (
                    <WorkoutCard
                        key={workout.id}
                        workout={workout}
                        onStart={() => onStartWorkout(workout)}
                    />
                ))}
            </div>
        </div>
    );
}

function WorkoutCard({ workout, onStart }: { workout: Workout, onStart: () => void }) {
    return (
        <div className="bg-neutral-900 rounded-xl p-5 border border-neutral-800 hover:border-neutral-700 transition-all group">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h4 className="font-semibold text-lg text-neutral-100">{workout.name}</h4>
                    <span className="text-xs font-medium text-blue-400 bg-blue-400/10 px-2 py-1 rounded-md mt-1 inline-block">
                        {workout.exercises.length} Exercises
                    </span>
                </div>
                <button
                    onClick={onStart}
                    className="bg-neutral-100 hover:bg-white text-black rounded-full p-2 transition-transform group-hover:scale-110 active:scale-95"
                >
                    <PlayCircle className="w-6 h-6" />
                </button>
            </div>
            <div className="space-y-1">
                {workout.exercises.slice(0, 3).map((ex) => (
                    <div key={ex.id} className="text-sm text-neutral-500 flex items-center gap-2">
                        <div className="w-1 h-1 bg-neutral-700 rounded-full" />
                        {ex.name}
                    </div>
                ))}
                {workout.exercises.length > 3 && (
                    <div className="text-xs text-neutral-600 pl-3">
                        + {workout.exercises.length - 3} more
                    </div>
                )}
            </div>
        </div>
    )
}
