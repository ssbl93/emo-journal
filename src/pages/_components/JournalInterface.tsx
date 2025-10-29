import { useState, useEffect } from 'react';

interface JournalEntry {
    id: string;
    content: string;
    emotion: string;
    timestamp: Date;
    aiResponse?: string;
}

const emotions = [
    { name: 'Happy', emoji: '😊', color: 'from-yellow-400 to-orange-400' },
    { name: 'Sad', emoji: '😢', color: 'from-blue-400 to-blue-600' },
    { name: 'Anxious', emoji: '😰', color: 'from-purple-400 to-purple-600' },
    { name: 'Angry', emoji: '😠', color: 'from-red-400 to-red-600' },
    { name: 'Grateful', emoji: '🙏', color: 'from-green-400 to-green-600' },
    { name: 'Confused', emoji: '😕', color: 'from-gray-400 to-gray-600' },
    { name: 'Excited', emoji: '🤗', color: 'from-pink-400 to-pink-600' },
    { name: 'Peaceful', emoji: '😌', color: 'from-teal-400 to-teal-600' },
];

export default function JournalInterface() {
    const [entries, setEntries] = useState<JournalEntry[]>([]);
    const [currentEntry, setCurrentEntry] = useState('');
    const [selectedEmotion, setSelectedEmotion] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [sessionId, setSessionId] = useState<string | null>(null);
    const [showAISupport, setShowAISupport] = useState(false);

    // Initialize session
    useEffect(() => {
        const initSession = async () => {
            try {
                const response = await fetch('/api/create-journal-session', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                });
                
                if (response.ok) {
                    const data = await response.json();
                    setSessionId(data.sessionId);
                }
            } catch (error) {
                console.error('Error initializing session:', error);
            }
        };

        initSession();
    }, []);

    // Load entries from local storage
    useEffect(() => {
        const saved = localStorage.getItem('journalEntries');
        if (saved) {
            const parsed = JSON.parse(saved);
            setEntries(parsed.map((e: any) => ({
                ...e,
                timestamp: new Date(e.timestamp)
            })));
        }
    }, []);

    const saveEntry = async () => {
        if (!currentEntry.trim() || !selectedEmotion) {
            return;
        }

        setLoading(true);

        try {
            const newEntry: JournalEntry = {
                id: Date.now().toString(),
                content: currentEntry,
                emotion: selectedEmotion,
                timestamp: new Date(),
            };

            // Get AI response if requested
            if (showAISupport && sessionId) {
                const response = await fetch('/api/journal-support', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        entry: currentEntry,
                        emotion: selectedEmotion,
                        sessionId,
                    }),
                });

                if (response.ok) {
                    const data = await response.json();
                    newEntry.aiResponse = data.response;
                    setSessionId(data.sessionId);
                }
            }

            const updatedEntries = [newEntry, ...entries];
            setEntries(updatedEntries);
            localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));

            // Reset form
            setCurrentEntry('');
            setSelectedEmotion('');
            setShowAISupport(false);
        } catch (error) {
            console.error('Error saving entry:', error);
        } finally {
            setLoading(false);
        }
    };

    const deleteEntry = (id: string) => {
        const updatedEntries = entries.filter(e => e.id !== id);
        setEntries(updatedEntries);
        localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));
    };

    const emotionStats = emotions.map(emotion => ({
        ...emotion,
        count: entries.filter(e => e.emotion === emotion.name).length,
    }));

    return (
        <div class="max-w-6xl mx-auto space-y-8">
            {/* New Entry Section */}
            <div class="bg-white/80 backdrop-blur rounded-2xl p-8 shadow-xl border border-white/50">
                <h3 class="text-2xl font-bold text-gray-900 mb-6">How are you feeling today?</h3>
                
                {/* Emotion Selector */}
                <div class="mb-6">
                    <label class="block text-sm font-medium text-gray-700 mb-3">Select your emotion</label>
                    <div class="grid grid-cols-4 md:grid-cols-8 gap-3">
                        {emotions.map((emotion) => (
                            <button
                                key={emotion.name}
                                onClick={() => setSelectedEmotion(emotion.name)}
                                className={`p-4 rounded-xl border-2 transition-all ${
                                    selectedEmotion === emotion.name
                                        ? `border-purple-500 bg-gradient-to-br ${emotion.color} scale-110`
                                        : 'border-gray-200 bg-white hover:border-purple-300 hover:scale-105'
                                }`}
                            >
                                <div class="text-3xl mb-1">{emotion.emoji}</div>
                                <div class={`text-xs font-medium ${
                                    selectedEmotion === emotion.name ? 'text-white' : 'text-gray-700'
                                }`}>
                                    {emotion.name}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Journal Entry Textarea */}
                <div class="mb-6">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Write your thoughts</label>
                    <textarea
                        value={currentEntry}
                        onChange={(e) => setCurrentEntry(e.target.value)}
                        placeholder="Express yourself freely... What's on your mind? How does this emotion feel in your body?"
                        className="w-full h-40 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none bg-white/50"
                    />
                </div>

                {/* AI Support Toggle */}
                <div class="mb-6 flex items-center gap-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <input
                        type="checkbox"
                        id="aiSupport"
                        checked={showAISupport}
                        onChange={(e) => setShowAISupport(e.target.checked)}
                        className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                    />
                    <label htmlFor="aiSupport" class="text-sm text-gray-700 cursor-pointer">
                        <span class="font-semibold">Get AI support and insights</span>
                        <span class="block text-xs text-gray-600 mt-1">
                            Receive compassionate feedback and emotional support from our AI companion
                        </span>
                    </label>
                </div>

                {/* Save Button */}
                <button
                    onClick={saveEntry}
                    disabled={!currentEntry.trim() || !selectedEmotion || loading}
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                    {loading ? 'Saving...' : 'Save Entry'}
                </button>
            </div>

            {/* Emotion Stats */}
            {entries.length > 0 && (
                <div class="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg border border-white/50">
                    <h3 class="text-xl font-bold text-gray-900 mb-4">Your Emotional Journey</h3>
                    <div class="grid grid-cols-4 md:grid-cols-8 gap-4">
                        {emotionStats.map((emotion) => (
                            <div key={emotion.name} class="text-center">
                                <div class="text-3xl mb-2">{emotion.emoji}</div>
                                <div class="text-2xl font-bold text-gray-900">{emotion.count}</div>
                                <div class="text-xs text-gray-600">{emotion.name}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Previous Entries */}
            <div class="space-y-4">
                <h3 class="text-2xl font-bold text-gray-900">Your Journal</h3>
                
                {entries.length === 0 ? (
                    <div class="bg-white/80 backdrop-blur rounded-2xl p-12 text-center shadow-lg border border-white/50">
                        <div class="text-6xl mb-4">📔</div>
                        <p class="text-gray-600">No entries yet. Start by sharing how you feel today!</p>
                    </div>
                ) : (
                    entries.map((entry) => {
                        const emotion = emotions.find(e => e.name === entry.emotion);
                        return (
                            <div key={entry.id} class="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg border border-white/50">
                                <div class="flex items-start justify-between mb-4">
                                    <div class="flex items-center gap-3">
                                        <div class={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br ${emotion?.color} text-2xl`}>
                                            {emotion?.emoji}
                                        </div>
                                        <div>
                                            <div class="font-semibold text-gray-900">{entry.emotion}</div>
                                            <div class="text-xs text-gray-600">
                                                {entry.timestamp.toLocaleDateString()} at {entry.timestamp.toLocaleTimeString()}
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => deleteEntry(entry.id)}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                        title="Delete entry"
                                    >
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                                <p class="text-gray-700 whitespace-pre-wrap mb-4">{entry.content}</p>
                                
                                {entry.aiResponse && (
                                    <div class="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-200">
                                        <div class="flex items-start gap-3">
                                            <div class="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                                </svg>
                                            </div>
                                            <div class="flex-1">
                                                <div class="text-xs font-semibold text-purple-900 mb-1">AI Support</div>
                                                <p class="text-sm text-gray-700">{entry.aiResponse}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}

