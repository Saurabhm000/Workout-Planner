import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { UserProfile, Workout, WorkoutHistory } from './types';

interface UserState {
    profile: UserProfile | null;
    setProfile: (profile: UserProfile) => void;
    updateProfile: (updates: Partial<UserProfile>) => void;
    resetProfile: () => void;
}

interface WorkoutState {
    currentPlan: Workout[];
    history: WorkoutHistory[];
    activeWorkout: Workout | null;
    setPlan: (plan: Workout[]) => void;
    startWorkout: (workout: Workout) => void;
    finishWorkout: (duration: number) => void;
    updateExerciseSet: (exerciseId: string, setId: string, updates: Partial<import('./types').Set>) => void;
    addSet: (exerciseId: string) => void;
    removeSet: (exerciseId: string, setId: string) => void;
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            profile: null,
            setProfile: (profile) => set({ profile }),
            updateProfile: (updates) =>
                set((state) => ({
                    profile: state.profile ? { ...state.profile, ...updates } : null,
                })),
            resetProfile: () => set({ profile: null }),
        }),
        {
            name: 'user-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);

export const useWorkoutStore = create<WorkoutState>()(
    persist(
        (set) => ({
            currentPlan: [],
            history: [],
            activeWorkout: null,
            setPlan: (plan) => set({ currentPlan: plan }),
            startWorkout: (workout) =>
                set({
                    activeWorkout: {
                        ...workout,
                        date: new Date().toISOString(),
                        exercises: workout.exercises.map((ex) => ({
                            ...ex,
                            sets: ex.sets.map((s) => ({ ...s, completed: false })), // Reset completion
                        })),
                    },
                }),
            finishWorkout: (duration) =>
                set((state) => {
                    if (!state.activeWorkout) return {};
                    const historyEntry: WorkoutHistory = {
                        id: crypto.randomUUID(),
                        workoutId: state.activeWorkout.id,
                        date: new Date().toISOString(),
                        exercises: state.activeWorkout.exercises,
                        durationMinutes: duration,
                    };
                    return {
                        history: [historyEntry, ...state.history],
                        activeWorkout: null,
                    };
                }),
            updateExerciseSet: (exerciseId, setId, updates) =>
                set((state) => {
                    if (!state.activeWorkout) return {};
                    const updatedExercises = state.activeWorkout.exercises.map((ex) => {
                        if (ex.id !== exerciseId) return ex;
                        return {
                            ...ex,
                            sets: ex.sets.map((s) => (s.id === setId ? { ...s, ...updates } : s)),
                        };
                    });
                    return { activeWorkout: { ...state.activeWorkout, exercises: updatedExercises } };
                }),
            addSet: (exerciseId) =>
                set((state) => {
                    if (!state.activeWorkout) return {};
                    const updatedExercises = state.activeWorkout.exercises.map((ex) => {
                        if (ex.id !== exerciseId) return ex;
                        const newSet = {
                            id: crypto.randomUUID(),
                            reps: 0,
                            weight: 0,
                            completed: false,
                        };
                        return { ...ex, sets: [...ex.sets, newSet] };
                    });
                    return { activeWorkout: { ...state.activeWorkout, exercises: updatedExercises } };
                }),
            removeSet: (exerciseId, setId) =>
                set((state) => {
                    if (!state.activeWorkout) return {};
                    const updatedExercises = state.activeWorkout.exercises.map((ex) => {
                        if (ex.id !== exerciseId) return ex;
                        return { ...ex, sets: ex.sets.filter(s => s.id !== setId) };
                    });
                    return { activeWorkout: { ...state.activeWorkout, exercises: updatedExercises } };
                })
        }),
        {
            name: 'workout-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
