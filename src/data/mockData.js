export const clubs = [
    { id: 1, name: 'Coding Club', category: 'Technical', icon: '💻', members: 124, seats: 150, description: 'Build projects, compete in hackathons, and level up your coding skills.', color: '#6366f1' },
    { id: 2, name: 'Robotics Society', category: 'Technical', icon: '🤖', members: 89, seats: 100, description: 'Design, build, and program robots for national competitions.', color: '#8b5cf6' },
    { id: 3, name: 'Literary Circle', category: 'Cultural', icon: '📚', members: 67, seats: 80, description: 'Explore literature, creative writing, and spoken word poetry.', color: '#ec4899' },
    { id: 4, name: 'Photography Club', category: 'Creative', icon: '📷', members: 93, seats: 100, description: 'Capture moments, learn editing, and exhibit your best shots.', color: '#f59e0b' },
    { id: 5, name: 'Debate Society', category: 'Cultural', icon: '🎤', members: 56, seats: 60, description: 'Sharpen rhetoric, participate in MUNs, and win debates.', color: '#10b981' },
    { id: 6, name: 'Music Band', category: 'Creative', icon: '🎵', members: 45, seats: 50, description: 'Jam sessions, live performances, and music production.', color: '#f43f5e' },
    { id: 7, name: 'Sports Council', category: 'Sports', icon: '⚽', members: 200, seats: 250, description: 'Organize inter-college tournaments and promote fitness.', color: '#0ea5e9' },
    { id: 8, name: 'Entrepreneurship Cell', category: 'Technical', icon: '🚀', members: 112, seats: 130, description: 'Launch startups, attend boot camps, and pitch ideas.', color: '#7c3aed' },
    { id: 9, name: 'Dance Crew', category: 'Creative', icon: '💃', members: 78, seats: 80, description: 'Contemporary, hip-hop, classical — express through movement.', color: '#e11d48' },
];

export const events = [
    { id: 1, title: 'Hackathon 2026', club: 'Coding Club', date: '2026-03-15', time: '09:00 AM', venue: 'Auditorium A', participants: 87, maxParticipants: 120, status: 'active', type: 'Competition', silPoints: 25, description: 'Annual 24-hour hackathon. Build solutions to real-world problems.' },
    { id: 2, title: 'RoboWars', club: 'Robotics Society', date: '2026-03-20', time: '10:00 AM', venue: 'Lab Complex', participants: 45, maxParticipants: 60, status: 'active', type: 'Competition', silPoints: 30, description: 'Battle your bots in the ultimate robot combat arena.' },
    { id: 3, title: 'Open Mic Night', club: 'Literary Circle', date: '2026-03-12', time: '06:00 PM', venue: 'Central Lawn', participants: 32, maxParticipants: 50, status: 'active', type: 'Cultural', silPoints: 10, description: 'Share poetry, stories, and spoken word under the stars.' },
    { id: 4, title: 'Photo Walk', club: 'Photography Club', date: '2026-03-18', time: '04:00 PM', venue: 'Heritage Block', participants: 28, maxParticipants: 40, status: 'active', type: 'Workshop', silPoints: 15, description: 'Explore campus through your lens with guided photography.' },
    { id: 5, title: 'Annual Debate', club: 'Debate Society', date: '2026-04-01', time: '02:00 PM', venue: 'Seminar Hall', participants: 20, maxParticipants: 30, status: 'upcoming', type: 'Competition', silPoints: 20, description: 'Inter-departmental debate championship.' },
    { id: 6, title: 'Battle of Bands', club: 'Music Band', date: '2026-04-05', time: '07:00 PM', venue: 'Open Air Theatre', participants: 40, maxParticipants: 80, status: 'upcoming', type: 'Cultural', silPoints: 15, description: 'Bands compete for the golden mic trophy.' },
    { id: 7, title: 'Cricket Premier League', club: 'Sports Council', date: '2026-03-25', time: '08:00 AM', venue: 'Main Ground', participants: 160, maxParticipants: 200, status: 'active', type: 'Sports', silPoints: 20, description: 'Inter-department cricket tournament. May the best team win!' },
    { id: 8, title: 'Startup Pitch Day', club: 'Entrepreneurship Cell', date: '2026-04-10', time: '11:00 AM', venue: 'Innovation Hub', participants: 35, maxParticipants: 50, status: 'upcoming', type: 'Workshop', silPoints: 25, description: 'Pitch your startup idea to industry mentors and investors.' },
];

export const silData = {
    totalPoints: 245,
    streak: 5,
    history: [
        { id: 1, activity: 'Hackathon 2026 Registration', points: 25, date: '2026-03-01', type: 'earn' },
        { id: 2, activity: 'Photo Walk Attendance', points: 15, date: '2026-02-28', type: 'earn' },
        { id: 3, activity: 'Open Mic Night', points: 10, date: '2026-02-25', type: 'earn' },
        { id: 4, activity: 'Coding Club Weekly Meet', points: 10, date: '2026-02-22', type: 'earn' },
        { id: 5, activity: 'Robotics Workshop', points: 20, date: '2026-02-20', type: 'earn' },
        { id: 6, activity: 'Debate Practice', points: 10, date: '2026-02-18', type: 'earn' },
        { id: 7, activity: 'Sports Day Participation', points: 20, date: '2026-02-15', type: 'earn' },
        { id: 8, activity: 'Literary Fest Volunteering', points: 15, date: '2026-02-12', type: 'earn' },
        { id: 9, activity: 'Startup Workshop', points: 25, date: '2026-02-10', type: 'earn' },
        { id: 10, activity: 'Music Jam Session', points: 10, date: '2026-02-08', type: 'earn' },
    ],
};

export const leaderboardData = [
    { id: 1, name: 'Arjun Mehta', department: 'Computer Science', points: 245, avatar: '🎓', rank: 1 },
    { id: 2, name: 'Sneha Patel', department: 'Electronics', points: 230, avatar: '⚡', rank: 2 },
    { id: 3, name: 'Rahul Verma', department: 'Mechanical', points: 210, avatar: '🔧', rank: 3 },
    { id: 4, name: 'Priya Singh', department: 'Information Tech', points: 195, avatar: '🌟', rank: 4 },
    { id: 5, name: 'Vikram Joshi', department: 'Civil', points: 180, avatar: '🏗️', rank: 5 },
    { id: 6, name: 'Ananya Gupta', department: 'Computer Science', points: 165, avatar: '💡', rank: 6 },
    { id: 7, name: 'Rohan Kapoor', department: 'Electrical', points: 150, avatar: '⚙️', rank: 7 },
    { id: 8, name: 'Meera Reddy', department: 'Biotech', points: 140, avatar: '🧬', rank: 8 },
    { id: 9, name: 'Karan Nair', department: 'Chemical', points: 125, avatar: '🧪', rank: 9 },
    { id: 10, name: 'Diya Sharma', department: 'Architecture', points: 110, avatar: '🏛️', rank: 10 },
];

export const notifications = [
    { id: 1, title: 'Hackathon 2026 Starts Tomorrow!', message: 'Don\'t forget to bring your laptop and charger.', time: '2 hours ago', type: 'event', read: false },
    { id: 2, title: 'You earned 25 SIL Points!', message: 'Points added for Hackathon Registration.', time: '1 day ago', type: 'sil', read: false },
    { id: 3, title: 'New Event: Battle of Bands', message: 'Music Band just announced a new event. Register now!', time: '2 days ago', type: 'event', read: true },
    { id: 4, title: 'Streak Bonus! 🔥', message: 'You\'ve maintained a 5-day activity streak. +5 bonus SIL!', time: '3 days ago', type: 'achievement', read: true },
    { id: 5, title: 'Leaderboard Update', message: 'You moved up to Rank #1 in the SIL leaderboard!', time: '4 days ago', type: 'sil', read: true },
];

export const analyticsData = {
    monthlyParticipation: [
        { month: 'Sep', students: 120, events: 8 },
        { month: 'Oct', students: 185, events: 12 },
        { month: 'Nov', students: 245, events: 15 },
        { month: 'Dec', students: 200, events: 10 },
        { month: 'Jan', students: 310, events: 18 },
        { month: 'Feb', students: 380, events: 22 },
        { month: 'Mar', students: 420, events: 25 },
    ],
    silGrowth: [
        { month: 'Sep', avgPoints: 45 },
        { month: 'Oct', avgPoints: 78 },
        { month: 'Nov', avgPoints: 112 },
        { month: 'Dec', avgPoints: 135 },
        { month: 'Jan', avgPoints: 178 },
        { month: 'Feb', avgPoints: 210 },
        { month: 'Mar', avgPoints: 245 },
    ],
    departmentStats: [
        { dept: 'CS', participation: 85, avgSIL: 210 },
        { dept: 'ECE', participation: 72, avgSIL: 185 },
        { dept: 'Mech', participation: 65, avgSIL: 160 },
        { dept: 'IT', participation: 78, avgSIL: 195 },
        { dept: 'Civil', participation: 55, avgSIL: 140 },
        { dept: 'EE', participation: 60, avgSIL: 155 },
    ],
    overviewStats: {
        totalStudents: 1247,
        activeClubs: 9,
        totalEvents: 48,
        avgSIL: 178,
    },
};
