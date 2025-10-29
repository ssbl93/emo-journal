import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async () => {
    try {
        const startTime = Date.now();
        
        // Generate a unique session ID
        const sessionId = `journal_${Date.now()}_${Math.random().toString(36).substring(7)}`;
        
        const timings = {
            startSession: Date.now() - startTime,
        };

        return new Response(
            JSON.stringify({ 
                sessionId, 
                timings,
                success: true 
            }),
            {
                status: 200,
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    } catch (error) {
        console.error('Error creating session:', error);
        return new Response(
            JSON.stringify({ 
                error: 'Failed to create session',
                details: error instanceof Error ? error.message : String(error)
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

