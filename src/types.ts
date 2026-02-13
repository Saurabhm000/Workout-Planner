export type Goal = 'strength' | 'hypertrophy' | 'endurance';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export interface UserProfile {
    name: string;
    age?: number;
    weight?: number; // in kg
    goal: Goal;
    experience: ExperienceLevel;
    daysPerWeek: number;
    isOnboarded: boolean;
}

export interface Set {
    id: string;
    reps: number;
    weight: number;
    completed: boolean;
}

export interface Exercise {
    id: string;
    name: string;
    targetSets: number;
    targetReps: string; // e.g., "8-12"
    sets: Set[];
    notes?: string;
}

export interface Workout {
    id: string;
    name: string;
    dayOfWeek: string; // e.g., "Monday"
    exercises: Exercise[];
    completed: boolean;
    date?: string; // ISO string 
}

export interface WorkoutHistory {
    id: string;
    workoutId: string;
    date: string;
    exercises: Exercise[];
    durationMinutes: number;
}
