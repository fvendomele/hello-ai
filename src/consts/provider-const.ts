export const PROVIDERS = {
    gemini: {
        name: 'Google Gemini',
        value: 'gemini',
        model: 'gemini-2.5-flash:generateContent',
        url: 'https://generativelanguage.googleapis.com/v1beta/models',
        keyUrl: 'https://aistudio.google.com/app/apikey',
    },
    github: {
        name: 'GitHub models',
        value: 'github',
        url: 'https://models.inference.ai.azure.com/chat/completions',
        model: 'gpt-4o'
    },
    groq: {
        name: 'Groq',
        value: 'groq',
        url: 'https://api.groq.com/openai/v1/chat/completions',
        keyUrl: 'https://console.groq.com/keys',
        model: 'llama-3.3-70b-versatile',
        temperature: 0.2
    },
    mistral: {
        name: 'Mistal AI',
        value: 'mistral',
        url: 'https://api.mistral.ai/v1/chat/completions',
        keyUrl: 'https://console.mistral.ai',
        model: 'mistral-small-latest'
    }
};