import { createContext, useContext, useState, useCallback } from 'react';
import { silData as initialSILData, leaderboardData as initialLeaderboard } from '../data/mockData';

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
    const [silPoints, setSilPoints] = useState(initialSILData.totalPoints);
    const [streak, setStreak] = useState(initialSILData.streak);
    const [pointsHistory, setPointsHistory] = useState(initialSILData.history);
    const [leaderboard, setLeaderboard] = useState(initialLeaderboard);
    const [level, setLevel] = useState(Math.floor(initialSILData.totalPoints / 100) + 1);
    const [showLevelUp, setShowLevelUp] = useState(false);
    const [silConfig, setSilConfig] = useState({
        basePoints: 10,
        leadershipMultiplier: 1.5,
        leadershipEnabled: true,
        streakBonus: 5,
        streakEnabled: true,
    });

    const addPoints = useCallback((amount, activity) => {
        let finalAmount = amount;
        if (silConfig.streakEnabled && streak >= 3) {
            finalAmount += silConfig.streakBonus;
        }

        setSilPoints(prev => {
            const newTotal = prev + finalAmount;
            const newLevel = Math.floor(newTotal / 100) + 1;
            if (newLevel > level) {
                setLevel(newLevel);
                setShowLevelUp(true);
                setTimeout(() => setShowLevelUp(false), 3000);
            }
            return newTotal;
        });

        setStreak(prev => prev + 1);

        setPointsHistory(prev => [
            { id: Date.now(), activity, points: finalAmount, date: new Date().toLocaleDateString(), type: 'earn' },
            ...prev,
        ]);

        setLeaderboard(prev => {
            const updated = prev.map(entry =>
                entry.id === 1 ? { ...entry, points: entry.points + finalAmount } : entry
            );
            return updated.sort((a, b) => b.points - a.points).map((e, i) => ({ ...e, rank: i + 1 }));
        });
    }, [streak, level, silConfig]);

    const tier = getTier(silPoints);
    const xpProgress = (silPoints % 100);
    const nextLevelPoints = (level) * 100;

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
