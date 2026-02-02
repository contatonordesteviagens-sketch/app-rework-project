import React, { useState } from 'react';

const EMOJI_OPTIONS = [
    '🧑‍💼', '👨‍💻', '👩‍💻', '👨‍🔧', '👩‍🔧', '👨‍🏭', '👩‍🏭', '👨‍💼', '👩‍💼',
    '👨‍🔬', '👩‍🔬', '👨‍🎨', '👩‍🎨', '👨‍🍳', '👩‍🍳', '👨‍⚕️', '👩‍⚕️', '👨‍🏫', '👩‍🏫',
    '💼', '💻', '🔧', '🔨', '🎨', '📱', '💡', '🚀', '🎯', '📊',
    '📈', '⚡', '🔥', '⭐', '✨', '🏆', '💪', '🎓', '📚', '🌟'
];

interface EmojiPickerProps {
    selectedEmoji?: string;
    onEmojiSelect: (emoji: string) => void;
}

const EmojiPicker: React.FC<EmojiPickerProps> = ({
    selectedEmoji = '🧑‍💼',
    onEmojiSelect
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (emoji: string) => {
        onEmojiSelect(emoji);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            {/* Selected Emoji Display */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-24 h-24 rounded-full bg-secondary border-2 border-border hover:border-accent transition-colors flex items-center justify-center text-5xl"
            >
                {selectedEmoji}
            </button>

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="absolute bottom-0 right-0 bg-accent text-white rounded-full p-2 shadow-lg hover:opacity-90 transition-opacity"
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
            </button>

            {/* Emoji Grid Popup */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Picker Modal */}
                    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-card border border-border rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-foreground">Escolha seu emoji</h3>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>

                        <div className="grid grid-cols-6 gap-3 max-h-80 overflow-y-auto">
                            {EMOJI_OPTIONS.map((emoji) => (
                                <button
                                    key={emoji}
                                    type="button"
                                    onClick={() => handleSelect(emoji)}
                                    className={`
                    w-full aspect-square rounded-xl text-3xl
                    hover:bg-accent/10 transition-all
                    ${selectedEmoji === emoji ? 'bg-accent/20 ring-2 ring-accent' : 'bg-secondary'}
                  `}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default EmojiPicker;
