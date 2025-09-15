import React, { useState } from 'react';

interface InputBarProps {
    onSendMessage: (message: string) => void;
    isLoading: boolean;
    isListening: boolean;
    onMicClick: () => void;
    setInput: (value: string) => void;
    inputValue: string;
}

const InputBar: React.FC<InputBarProps> = ({ onSendMessage, isLoading, isListening, onMicClick, setInput, inputValue }) => {

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim() && !isLoading) {
            onSendMessage(inputValue);
            setInput('');
        }
    };

    return (
        <div className="bg-white p-4 border-t border-gray-200 rounded-b-2xl shadow-inner">
            <form onSubmit={handleSubmit} className="flex items-center space-x-3">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={isListening ? "Listening..." : "Ask a question..."}
                    disabled={isLoading}
                    className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-400 focus:outline-none transition duration-300 disabled:opacity-50"
                    aria-label="Chat input"
                />
                <button
                    type="button"
                    onClick={onMicClick}
                    disabled={isLoading}
                    className={`p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 disabled:opacity-50 transition-colors duration-300 ${isListening ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-purple-500 hover:bg-purple-600 text-white'}`}
                    aria-label={isListening ? 'Stop listening' : 'Start voice input'}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                </button>
                <button
                    type="submit"
                    disabled={isLoading || !inputValue.trim()}
                    className="bg-teal-500 text-white rounded-xl p-3 hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 disabled:bg-teal-300 transition-colors duration-300"
                    aria-label="Send message"
                >
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                </button>
            </form>
        </div>
    );
};

export default InputBar;
