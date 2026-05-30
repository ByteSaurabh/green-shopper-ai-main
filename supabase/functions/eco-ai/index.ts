import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const ECOSORT_API = "https://ecosortai-api.onrender.com/recommend";

const PRODUCT_INTENT_KEYWORDS = [
  "find", "recommend", "suggest", "search", "show", "give me", "list",
  "eco-friendly product", "eco friendly product", "sustainable product",
  "under ₹", "under rs", "under ₹", "below ₹", "below rs",
  "buy", "shop", "product", "alternative", "bottle", "toothbrush",
  "bag", "clothing", "cleaner", "soap", "shampoo",
];

function isProductQuery(text: string): boolean {
  const lower = text.toLowerCase();
  return PRODUCT_INTENT_KEYWORDS.some((kw) => lower.includes(kw));
}

function extractSearchQuery(text: string): string {
  // Remove common intent prefixes to get the product search query
  let q = text
    .replace(/^(find|recommend|suggest|show|give me|search for|search|list)\s+(me\s+)?(some\s+)?(an?\s+)?/i, "")
    .replace(/^(eco[- ]?friendly|sustainable|green)\s+/i, "")
    .trim();
  return q || text;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, mode } = await req.json();

    // Get the latest user message
    const lastUserMsg = [...messages].reverse().find((m: any) => m.role === "user");
    const userText = lastUserMsg?.content || "";

    // If mode is "chat" and user query looks like a product search, route to EcoSortAI
    if (mode === "chat" && isProductQuery(userText)) {
      try {
        const searchQuery = extractSearchQuery(userText);
        const url = `${ECOSORT_API}?query=${encodeURIComponent(searchQuery)}`;
        console.log("EcoSortAI API call:", url);

        const ecoRes = await fetch(url);
        if (!ecoRes.ok) {
          throw new Error(`EcoSortAI API error: ${ecoRes.status}`);
        }

        const ecoData = await ecoRes.json();
        const recommendations = ecoData.recommendations || ecoData || [];

        if (Array.isArray(recommendations) && recommendations.length > 0) {
          return new Response(
            JSON.stringify({
              type: "recommendations",
              recommendations,
              response: "Here are eco-friendly alternatives with the highest sustainability scores:",
            }),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
        // If no results, fall through to Gemini chat
      } catch (ecoErr) {
        console.error("EcoSortAI API error, falling back to Gemini:", ecoErr);
        // Fall through to Gemini
      }
    }

    // Gemini chat via AI gateway
    const AI_GATEWAY_API_KEY = Deno.env.get("AI_GATEWAY_API_KEY");
    if (!AI_GATEWAY_API_KEY) throw new Error("AI_GATEWAY_API_KEY is not configured");

    const systemPrompts: Record<string, string> = {
      chat: `You are EcoSortAI Assistant, an expert in eco-friendly and sustainable products. You help users find green alternatives, explain eco scores, carbon footprints, recyclability, and sustainability. Be helpful, concise, and always suggest eco-friendly options. Use emojis sparingly. Format responses with markdown.`,
      search: `You are an eco-product search AI. Given a user's search query, return a JSON array of recommended eco-friendly products. Each product should have: name, category, ecoScore (0-10), carbonFootprint (kg CO2), price, material, recyclable (boolean), organic (boolean), energyEfficient (boolean), description, isEcoFriendly (boolean), rating (1-5). Return 3-5 realistic products. Only return the JSON array, no other text.`,
      describe: `You are an eco-product description generator. Given product details, generate a compelling, sustainability-focused description highlighting environmental benefits, materials, and eco-impact. Keep it to 2-3 sentences. Use markdown formatting.`,
    };

    const systemPrompt = systemPrompts[mode] || systemPrompts.chat;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${AI_GATEWAY_API_KEY}`,
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: systemPrompt },
            ...messages.map((m: { role: string; content: string }) => ({
              role: m.role,
              content: m.content,
            })),
          ],
          temperature: mode === "search" ? 0.3 : 0.7,
          max_tokens: mode === "search" ? 2000 : 1000,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI Gateway error:", response.status, errorText);

      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add funds." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ error: "AI service error", details: errorText }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || "I couldn't generate a response.";

    return new Response(
      JSON.stringify({ type: "chat", response: text }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (e) {
    console.error("eco-ai error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
