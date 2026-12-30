
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Use POST method" },
        { status: 405, headers: cors }
      );
    }

    try {
      const { message } = await request.json();

      if (!message || typeof message !== "string") {
        return Response.json(
          { error: "Please enter a message" },
          { status: 400, headers: cors }
        );
      }

      const result = await env.AI.run(
        "@cf/meta/llama-3.1-8b-instruct",
        {
          messages: [
            {
              role: "system",
              content: "You are AJAY AI, a helpful multilingual AI assistant. Reply in the user's language."
            },
            {
              role: "user",
              content: message.slice(0, 4000)
            }
          ]
        }
      );

      return Response.json(
        { reply: result.response },
        { headers: cors }
      );

    } catch (error) {
      return Response.json(
        { error: "AI service is not configured or unavailable." },
        { status: 500, headers: cors }
      );
    }
  }
};
