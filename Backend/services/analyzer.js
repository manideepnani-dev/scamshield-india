export const analyzeText = (text) => {
  let score = 0;

  const keywords = ["pay", "urgent", "otp", "offer", "click"];

  keywords.forEach(word => {
    if (text.toLowerCase().includes(word)) {
      score += 0.2;
    }
  });

  let risk = "SAFE";

  if (score > 0.6) {
    risk = "SCAM";
  } else if (score > 0.3) {
    risk = "SUSPICIOUS";
  }

  return {
    risk,
    score,
    reason: "Based on suspicious keywords"
  };
};