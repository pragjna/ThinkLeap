import React from 'react';

const TutorAvatar: React.FC = () => {
    return (
        <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold text-xl shadow-md flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 6.879L12 9m2.121-2.121L12 9m0 0L9.879 11.121M12 9l2.121 2.121" />
            </svg>
        </div>
    );
};

export default TutorAvatar;
