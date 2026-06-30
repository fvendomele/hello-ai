export const DEFAULT_HEADERS = (credential: string) => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${credential}`
});

export const DEFAULT_BODY = (model: string, prompt: string) => ({
    model: model,
    messages: [{ role: 'user', content: prompt }]
});

export const DEFAULT_CONTENT = (data: any) => data.choices[0].message.content;