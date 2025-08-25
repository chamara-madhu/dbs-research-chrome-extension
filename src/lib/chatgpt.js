export default class ChatGPT {
  constructor() {
    this.url = "https://api.openai.com/v1";
    this.model = "gpt-4o";
    this.temperature = 0.7;
    this.max_tokens = 2048;
    this.apiKey = null;
  }

  async init() {
    return new Promise((resolve) => {
      chrome.storage.local.get(["gptApiKey"], (result) => {
        this.apiKey = result.gptApiKey;
        console.log("API Key loaded:", this.apiKey);
        resolve(this);
      });
    });
  }

  async getCompletion(prompt) {
    const path = `${this.url}/chat/completions`;
    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages: [
          {
            role: "user",
            content: `You are an advanced AI trained to analyze advertisements. Your job is to determine whether an advertisement is 
				- "Probably Scam" 
				- "Probably Legitimate"

				Your evaluation should be based on these factors:
				1. **Evaluate pricing**: Is the price unusually low, or does the listing offer free items or deals that seem too good to be true?
        2. **Analyze language**: Does the listing use urgent or high-pressure phrases (e.g., "Act now!!!") or excessive punctuation?
        3. **Identify scam indicators**: Does the listing request sensitive information, require upfront payments, or include suspicious links?
        4. **Verify seller credibility**: Is the seller's Facebook account recently created or lacking verifiable activity or "Profile not shown"?
        5. **Assess contextual fit**: Does the price align with market norms for the item type and location?
        6. **Check for errors**: Are there spelling mistakes, grammatical errors, or links to untrustworthy domains?

				**Return your response in this JSON format:**
				{
					"classification": "Probably Scam" | "Probably Legitimate",
					"reasons": [
						"Reason 1...",
						"Reason 2...",
						"Reason 3..."
					]
				} 
				
				Below is the advertisement details:
				${prompt}`,
          },
        ], // GPT-4o requires messages array
        temperature: this.temperature,
        max_tokens: this.max_tokens,
      }),
    });

    try {
      const data = await response.json();
      return data.choices[0]?.message?.content || "No response";
    } catch (error) {
      return `Error: ${error.message}`;
    }
  }
}
