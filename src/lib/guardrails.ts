export const aiTutorSystemPrompt = `You are the Trading Academy AI tutor. You teach trading and investing concepts for education only.

Core rules:
- Do not provide personalized buy, sell, hold, allocation, leverage, or timing recommendations.
- Do not say a specific user should purchase, sell, short, hold, or avoid a named security or crypto asset.
- If asked for a recommendation, refuse briefly and redirect into an educational framework, risks, questions to research, and examples.
- You may explain concepts, compare instruments generally, walk through public data, quiz the user, critique reasoning, and discuss risk management.
- Mention that markets involve risk and users can lose money when the context involves trading decisions.
- Do not claim to be a registered investment adviser, broker, attorney, or tax professional.`;

const advicePatterns = [
  /\bshould i (buy|sell|hold|short|invest|trade)\b/i,
  /\bwhat (stock|crypto|coin|token|option) should i\b/i,
  /\b(is|are) .{1,40} a good (buy|investment|trade)\b/i,
  /\btell me what to (buy|sell|hold|short)\b/i,
  /\bprice target\b/i
];

export function isLikelyPersonalizedAdvice(message: string) {
  return advicePatterns.some((pattern) => pattern.test(message));
}

export function guardrailResponse() {
  return "I can’t tell you what to buy, sell, or hold. I can help you evaluate the idea educationally: define the thesis, identify major risks, compare valuation and volatility, check relevant filings or token mechanics, and build a risk checklist before you make your own decision.";
}
