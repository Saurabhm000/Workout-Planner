import { ExperienceLevel, Goal, Workout, Exercise } from '../types';

const generateId = () => crypto.randomUUID();

const createExercise = (name: string, sets: number, reps: string): Exercise => ({
    id: generateId(),
    name,
    targetSets: sets,
    targetReps: reps,
    sets: [],
});

export const generateSplit = (
    goal: Goal,
    experience: ExperienceLevel,
    daysPerWeek: number
): Workout[] => {
    const workouts: Workout[] = [];

    // Simple logic to determine split type
    // This can be expanded significantly

    if (daysPerWeek === 3) {
        // Full Body Split
        workouts.push(
            {
                id: generateId(),
                name: 'Full Body A',
                dayOfWeek: 'Monday',
                completed: false,
                exercises: [
                    createExercise('Squat', 3, '8-10'),
                    createExercise('Bench Press', 3, '8-10'),
                    createExercise('Bent Over Row', 3, '10-12'),
                    createExercise('Overhead Press', 3, '10-12'),
                    createExercise('Dumbbell Curl', 3, '12-15'),
                ],
            },
            {
                id: generateId(),
                name: 'Full Body B',
                dayOfWeek: 'Wednesday',
                completed: false,
                exercises: [
                    createExercise('Deadlift', 3, '5-8'),
                    createExercise('Pull Up', 3, 'AMRAP'),
                    createExercise('Dips', 3, '10-12'),
                    createExercise('Lunge', 3, '10-12'),
                    createExercise('Face Pull', 3, '15-20'),
                ],
            },
            {
                id: generateId(),
                name: 'Full Body C',
                dayOfWeek: 'Friday',
                completed: false,
                exercises: [
                    createExercise('Leg Press', 3, '10-12'),
                    createExercise('Incline Dumbbell Press', 3, '10-12'),
                    createExercise('Lat Pulldown', 3, '10-12'),
                    createExercise('Lateral Raise', 3, '15-20'),
                    createExercise('Tricep Extension', 3, '12-15'),
                ],
            }
        );
    } else if (daysPerWeek === 4) {
        // Upper/Lower Split
        workouts.push(
            {
                id: generateId(),
                name: 'Upper A',
                dayOfWeek: 'Monday',
                completed: false,
                exercises: [
                    createExercise('Bench Press', 3, '6-8'),
                    createExercise('Bent Over Row', 3, '8-10'),
                    createExercise('Overhead Press', 3, '8-10'),
                    createExercise('Lat Pulldown', 3, '10-12'),
                ]
            },
            {
                id: generateId(),
                name: 'Lower A',
                dayOfWeek: 'Tuesday',
                completed: false,
                exercises: [
                    createExercise('Squat', 3, '6-8'),
                    createExercise('Romanian Deadlift', 3, '8-10'),
                    createExercise('Leg Extension', 3, '12-15'),
                    createExercise('Calf Raise', 4, '15-20'),
                ]
            },
            {
                id: generateId(),
                name: 'Upper B',
                dayOfWeek: 'Thursday',
                completed: false,
                exercises: [
                    createExercise('Incline Dumbbell Press', 3, '8-10'),
                    createExercise('Pull Up', 3, 'AMRAP'),
                    createExercise('Lateral Raise', 3, '12-15'),
                    createExercise('Bicep Curl', 3, '10-12'),
                    createExercise('Tricep Extension', 3, '10-12'),
                ]
            },
            {
                id: generateId(),
                name: 'Lower B',
                dayOfWeek: 'Friday',
                completed: false,
                exercises: [
                    createExercise('Deadlift', 3, '5-8'),
                    createExercise('Leg Press', 3, '10-12'),
                    createExercise('Lunge', 3, '10-12'),
                    createExercise('Leg Curl', 3, '12-15'),
                ]
            }
        );
    } else {
        // PPL (Push Pull Legs) or 5-day Bro split fallback logic
        // Defaulting to PPL for 5-6 days or fallbacks
        workouts.push(
            {
                id: generateId(),
                name: 'Push',
                dayOfWeek: 'Monday',
                completed: false,
                exercises: [
                    createExercise('Bench Press', 3, '8-10'),
                    createExercise('Overhead Press', 3, '10-12'),
                    createExercise('Incline Dumbbell Press', 3, '10-12'),
                    createExercise('Lateral Raise', 4, '15-20'),
                    createExercise('Tricep Pushdown', 3, '12-15'),
                ]
            },
            {
                id: generateId(),
                name: 'Pull',
                dayOfWeek: 'Tuesday',
                completed: false,
                exercises: [
                    createExercise('Deadlift', 3, '5-8'),
                    createExercise('Pull Up', 3, '8-10'),
                    createExercise('Barbell Row', 3, '8-10'),
                    createExercise('Face Pull', 3, '15-20'),
                    createExercise('Bicep Curl', 3, '12-15'),
                ]
            },
            {
                id: generateId(),
                name: 'Legs',
                dayOfWeek: 'Wednesday',
                completed: false,
                exercises: [
                    createExercise('Squat', 3, '6-8'),
                    createExercise('Romanian Deadlift', 3, '8-10'),
                    createExercise('Leg Press', 3, '10-12'),
                    createExercise('Leg Curl', 3, '12-15'),
                    createExercise('Calf Raise', 4, '15-20'),
                ]
            },
            {
                id: generateId(),
                name: 'Push',
                dayOfWeek: 'Thursday',
                completed: false,
                exercises: [
                    createExercise('Overhead Press', 3, '8-10'),
                    createExercise('Close Grip Bench Press', 3, '10-12'),
                    createExercise('Dumbbell Fly', 3, '12-15'),
                    createExercise('Lateral Raise', 4, '15-20'),
                ]
            },
            {
                id: generateId(),
                name: 'Pull',
                dayOfWeek: 'Friday',
                completed: false,
                exercises: [
                    createExercise('Chin Up', 3, '8-10'),
                    createExercise('Lat Pulldown', 3, '10-12'),
                    createExercise('Meadows Row', 3, '10-12'),
                    createExercise('Hammer Curl', 3, '12-15'),
                ]
            }
        );

        if (daysPerWeek === 6) {
            workouts.push({
                id: generateId(),
                name: 'Legs',
                dayOfWeek: 'Saturday',
                completed: false,
                exercises: [
                    createExercise('Front Squat', 3, '8-10'),
                    createExercise('Lunge', 3, '12-15'),
                    createExercise('Leg Extension', 3, '15-20'),
                    createExercise('Leg Curl', 3, '15-20'),
                ]
            });
        }
    }

    // Adjust volume based on goal (simplistic adjustment)
    if (goal === 'strength') {
        workouts.forEach(w => w.exercises.forEach(e => {
            e.targetReps = '5-8';
            e.targetSets = Math.min(e.targetSets + 1, 5);
        }));
    } else if (goal === 'endurance') {
        workouts.forEach(w => w.exercises.forEach(e => {
            e.targetReps = '15-20';
        }));
    }

    // Adjust based on experience
    if (experience === 'beginner') {
        workouts.forEach(w => w.exercises.forEach(e => {
            e.targetSets = Math.max(e.targetSets - 1, 2); // Reduce volume for beginners
        }));
    } else if (experience === 'advanced') {
        workouts.forEach(w => w.exercises.forEach(e => {
            e.targetSets = Math.min(e.targetSets + 1, 6); // Increase volume for advanced
        }));
    }

    return workouts;
};
