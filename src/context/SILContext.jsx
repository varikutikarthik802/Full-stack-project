import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import api from '../api';
import { useAuth } from './AuthContext';

const SILContext = createContext();

const TIERS = [
    { name: 'Bronze', min: 0, color: '#CD7F32', icon: '🥉' },
    { name: 'Silver', min: 100, color: '#C0C0C0', icon: '🥈' },
    { name: 'Gold', min: 300, color: '#FFD700', icon: '🥇' },
    { name: 'Platinum', min: 600, color: '#E5E4E2', icon: '💎' },
];

function getTier(points) {
    for (let i = TIERS.length - 1; i >= 0; i--) {
        if (points >= TIERS[i].min) return TIERS[i];
    }
    return TIERS[0];
}

export function SILProvider({ children }) {
    const { isAuthenticated } = useAuth();
    const [silPoints, setSilPoints] = useState(0);
    const [streak, setStreak] = useState(0);
    const [level, setLevel] = useState(1);
    const [pointsHistory, setPointsHistory] = useState([]);
    const [leaderboard, setLeaderboard] = useState([]);
    const [showLevelUp, setShowLevelUp] = useState(false);
    const [silConfig, setSilConfig] = useState({
        basePoints: 10,
        leadershipMultiplier: 1.5,
        leadershipEnabled: true,
        streakBonus: 5,
        streakEnabled: true,
    });

    // Fetch SIL data on auth
    useEffect(() => {
        if (!isAuthenticated) return;

        api.get('/sil/points')
            .then(data => {
                setSilPoints(data.totalPoints);
                setStreak(data.streak);
                setLevel(data.level);
            })
            .catch(() => { });

        api.get('/sil/history')
            .then(data => setPointsHistory(data))
            .catch(() => { });

        api.get('/sil/leaderboard')
            .then(data => setLeaderboard(data))
            .catch(() => { });
    }, [isAuthenticated]);

    const addPoints = useCallback(async (amount, activity) => {
        try {
            const data = await api.post('/sil/add-points', { activity, points: amount });
            setSilPoints(data.totalPoints);
            setLevel(prev => {
                const newLevel = data.level;
                if (newLevel > prev) {
                    setShowLevelUp(true);
                    setTimeout(() => setShowLevelUp(false), 3000);
                }
                return newLevel;
            });
            setStreak(prev => prev + 1);
            setPointsHistory(prev => [data.record, ...prev]);

            // Refresh leaderboard
            const lb = await api.get('/sil/leaderboard');
            setLeaderboard(lb);
        } catch (err) {
            console.error('Failed to add points:', err);
        }
    }, []);

    const tier = getTier(silPoints);
    const xpProgress = silPoints % 100;
    const nextLevelPoints = level * 100;

    return (
        <SILContext.Provider
            value={{
                silPoints,
                streak,
                pointsHistory,
                leaderboard,
                tier,
                level,
                xpProgress,
                nextLevelPoints,
                showLevelUp,
                addPoints,
                silConfig,
                setSilConfig,
                TIERS,
                getTier,
            }}
        >
            {children}
        </SILContext.Provider>
    );
}

export const useSIL = () => useContext(SILContext);
