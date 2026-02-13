import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import WorkoutView from './components/WorkoutView';
import History from './components/History';
import { useUserStore, useWorkoutStore } from './store';

function AppContent() {
    const { profile } = useUserStore();
    const { activeWorkout, startWorkout } = useWorkoutStore();

    // If workout is active, force show it (modal style or specific route)
    // For simplicity, we render it conditionally on top or route to it.

    if (!profile?.isOnboarded) {
        return <Onboarding />;
    }

    return (
        <Routes>
            <Route path="/" element={
                activeWorkout ? (
                    <WorkoutView onBack={() => { /* Handle back if needed, but usually finish ends it */ }} />
                ) : (
                    <Dashboard onStartWorkout={startWorkout} />
                )
            } />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Layout>
                <AppContent />
            </Layout>
        </BrowserRouter>
    )
}

export default App
