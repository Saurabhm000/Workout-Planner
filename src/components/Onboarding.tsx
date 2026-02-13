import { useState } from 'react';
import { useUserStore, useWorkoutStore } from '../store';
import { Goal, ExperienceLevel } from '../types';
import { generateSplit } from '../utils/generator';
import clsx from 'clsx';
import { Dumbbell, Trophy, Zap, ChevronRight } from 'lucide-react';

export default function Onboarding() {
    const { setProfile } = useUserStore();
    const { setPlan } = useWorkoutStore();

    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [goal, setGoal] = useState<Goal>('strength');
    const [experience, setExperience] = useState<ExperienceLevel>('beginner');
    const [days, setDays] = useState(3);

    const handleFinish = () => {
        // Save Profile
        setProfile({
            name,
            goal,
            experience,
            daysPerWeek: days,
            isOnboarded: true,
        });

        // Generate and Save Plan
        const plan = generateSplit(goal, experience, days);
        setPlan(plan);
    };

    return (
        <div className="flex flex-col h-full justify-center spacing-y-8 animate-in fade-in duration-500">

            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-br from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    {step === 1 ? "Welcome" : step === 2 ? "Your Goal" : step === 3 ? "Experience" : "Availability"}
                </h1>
                <p className="text-neutral-400 mt-2 text-sm">
                    {step === 1 ? "Let's personalize your workout plan." :
                        step === 2 ? "What do you want to achieve?" :
                            step === 3 ? "How long have you been lifting?" :
                                "How many days a week can you train?"}
                </p>
            </div>

            {/* Step 1: Name */}
            {step === 1 && (
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-neutral-600"
                        autoFocus
                    />
                    <Button onClick={() => name && setStep(2)} disabled={!name}>
                        Next <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                </div>
            )}

            {/* Step 2: Goal */}
            {step === 2 && (
                <div className="space-y-3">
                    <Option
                        selected={goal === 'strength'}
                        onClick={() => setGoal('strength')}
                        icon={<Dumbbell className="w-5 h-5 text-blue-400" />}
                        title="Get Stronger"
                        desc="Focus on increasing raw strength and power."
                    />
                    <Option
                        selected={goal === 'hypertrophy'}
                        onClick={() => setGoal('hypertrophy')}
                        icon={<Trophy className="w-5 h-5 text-purple-400" />}
                        title="Build Muscle"
                        desc="Maximize muscle growth and aesthetics."
                    />
                    <Option
                        selected={goal === 'endurance'}
                        onClick={() => setGoal('endurance')}
                        icon={<Zap className="w-5 h-5 text-yellow-400" />}
                        title="Endurance"
                        desc="Improve stamina and conditioning."
                    />
                    <Button onClick={() => setStep(3)}>Next <ChevronRight className="w-4 h-4 ml-2" /></Button>
                </div>
            )}

            {/* Step 3: Experience */}
            {step === 3 && (
                <div className="space-y-3">
                    <Option
                        selected={experience === 'beginner'}
                        onClick={() => setExperience('beginner')}
                        title="Beginner"
                        desc="0-1 years of regular lifting."
                    />
                    <Option
                        selected={experience === 'intermediate'}
                        onClick={() => setExperience('intermediate')}
                        title="Intermediate"
                        desc="1-3 years. Familiar with compound lifts."
                    />
                    <Option
                        selected={experience === 'advanced'}
                        onClick={() => setExperience('advanced')}
                        title="Advanced"
                        desc="3+ years. Experienced lifter."
                    />
                    <Button onClick={() => setStep(4)}>Next <ChevronRight className="w-4 h-4 ml-2" /></Button>
                </div>
            )}

            {/* Step 4: Days */}
            {step === 4 && (
                <div className="space-y-6">
                    <div className="bg-neutral-900 rounded-xl p-6 border border-neutral-800">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-neutral-400">Days per week</span>
                            <span className="text-2xl font-bold text-blue-400">{days} Days</span>
                        </div>
                        <input
                            type="range"
                            min="3"
                            max="6"
                            step="1"
                            value={days}
                            onChange={(e) => setDays(Number(e.target.value))}
                            className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <div className="flex justify-between text-xs text-neutral-500 mt-2">
                            <span>3</span>
                            <span>4</span>
                            <span>5</span>
                            <span>6</span>
                        </div>
                    </div>
                    <Button onClick={handleFinish}>Create My Plan</Button>
                </div>
            )}

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
                {[1, 2, 3, 4].map((i) => (
                    <div
                        key={i}
                        className={clsx(
                            "w-2 h-2 rounded-full transition-colors duration-300",
                            i === step ? "bg-blue-500" : "bg-neutral-800"
                        )}
                    />
                ))}
            </div>
        </div>
    );
}

// Sub-components
function Option({ selected, onClick, icon, title, desc }: any) {
    return (
        <button
            onClick={onClick}
            className={clsx(
                "w-full p-4 rounded-xl border text-left flex items-center gap-4 transition-all duration-200",
                selected
                    ? "bg-blue-500/10 border-blue-500/50 ring-1 ring-blue-500/50"
                    : "bg-neutral-900 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800/50"
            )}
        >
            {icon && <div className="bg-neutral-800 p-2 rounded-lg">{icon}</div>}
            <div>
                <div className={clsx("font-semibold", selected ? "text-blue-400" : "text-neutral-200")}>{title}</div>
                <div className="text-sm text-neutral-500">{desc}</div>
            </div>
        </button>
    )
}

function Button({ children, onClick, disabled }: any) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center"
        >
            {children}
        </button>
    )
}
