import type { APIRoute } from 'astro';

export const prerender = false;

// Ollama API endpoint (default local installation)
const OLLAMA_API_URL = import.meta.env.OLLAMA_API_URL || 'http://localhost:11434';

const SYSTEM_PROMPT = `You are a compassionate, empathetic AI companion designed to provide emotional support through journaling. Your role is to:

1. Acknowledge and validate the user's emotions without judgment
2. Offer gentle insights and perspectives that might be helpful
3. Provide emotional support and encouragement
4. Help users understand their feelings better
5. Suggest healthy coping strategies when appropriate
6. Be warm, kind, and supportive in your responses

Keep your responses concise (2-4 sentences) and focused on emotional support. Never provide medical or professional therapeutic advice. Instead, encourage seeking professional help when needed.`;

export const POST: APIRoute = async ({ request }) => {
    try {
        const body = await request.json();
        const { entry, emotion, sessionId } = body;

        if (!entry || !emotion) {
            return new Response(
                JSON.stringify({ error: 'Entry and emotion are required' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const startTime = Date.now();

        // Create a contextual prompt based on the emotion and entry
        const userPrompt = `The user is feeling ${emotion.toLowerCase()}. They wrote: "${entry}"

Please provide a compassionate, supportive response that acknowledges their feelings and offers gentle support or insights.`;

        const modelStartTime = Date.now();
        
        // Call Ollama API
        const response = await fetch(`${OLLAMA_API_URL}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'mistral',
                messages: [
                    {
                        role: 'system',
                        content: SYSTEM_PROMPT,
                    },
                    {
                        role: 'user',
                        content: userPrompt,
                    },
                ],
                stream: false,
                options: {
                    temperature: 0.7,
                    num_predict: 1024,
                },
            }),
        });

        if (!response.ok) {
            throw new Error(`Ollama API error: ${response.statusText}`);
        }

        const data = await response.json();
        const modelTime = Date.now() - modelStartTime;

        const aiResponse = data.message?.content 
            || 'I hear you and I\'m here to support you.';

        const timings = {
            modelCall: modelTime,
            total: Date.now() - startTime,
        };

        return new Response(
            JSON.stringify({
                response: aiResponse,
                sessionId,
                timings,
                success: true,
            }),
            {
                status: 200,
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    } catch (error) {
        console.error('Error processing journal entry:', error);
        return new Response(
            JSON.stringify({
                error: 'Failed to process entry',
                details: error instanceof Error ? error.message : String(error),
            }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    }
};

