import React from 'react';
import { Badge } from '../types';
import { badges } from '../badges';

interface BadgesModalProps {
    unlockedBadges: string[];
    onClose: () => void;
}

const BadgesModal: React.FC<BadgesModalProps> = ({ unlockedBadges, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 m-4 relative transform transition-all duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
                    aria-label="Close"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Your Badge Collection</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-h-[60vh] overflow-y-auto p-2">
                    {badges.map((badge) => {
                        const isUnlocked = unlockedBadges.includes(badge.id);
                        return (
                            <div
                                key={badge.id}
                                className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${isUnlocked ? 'border-yellow-400 bg-yellow-50' : 'border-gray-200 bg-gray-100'}`}
                            >
                                <span className={`text-6xl mb-2 transition-transform duration-300 ${isUnlocked ? '' : 'grayscale'}`}>{badge.icon}</span>
                                <h3 className={`font-bold text-lg text-center ${isUnlocked ? 'text-gray-800' : 'text-gray-500'}`}>{badge.name}</h3>
                                <p className={`text-sm text-center mt-1 ${isUnlocked ? 'text-gray-600' : 'text-gray-400'}`}>{badge.description}</p>
                                {!isUnlocked && <p className="text-xs text-gray-400 font-semibold mt-2">Earn {badge.threshold} XP</p>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default BadgesModal;
