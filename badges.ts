import { Badge } from './types';

export const badges: Badge[] = [
    {
        id: 'newbie',
        name: 'Curious Newbie',
        description: 'You\'ve started your first lesson! The journey of a thousand miles begins with a single step.',
        icon: '🔰',
        threshold: 10,
    },
    {
        id: 'brainy_beginner',
        name: 'Brainy Beginner',
        description: 'You\'ve earned your first 50 XP! Keep that brain buzzing!',
        icon: '🧠',
        threshold: 50,
    },
    {
        id: 'star_student',
        name: 'Star Student',
        description: '100 XP! You\'re shining bright!',
        icon: '⭐',
        threshold: 100,
    },
    {
        id: 'learning_dynamo',
        name: 'Learning Dynamo',
        description: '250 XP! Your mind is a powerhouse of knowledge!',
        icon: '⚡',
        threshold: 250,
    },
    {
        id: 'quest_master',
        name: 'Quest Master',
        description: '500 XP! You are a true adventurer in the world of learning.',
        icon: '🗺️',
        threshold: 500,
    },
    {
        id: 'wisdom_wizard',
        name: 'Wisdom Wizard',
        description: '1000 XP! You\'ve reached a legendary level of wisdom!',
        icon: '🧙',
        threshold: 1000,
    },
];
