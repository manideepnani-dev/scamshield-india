import { analyzeText } from "../services/analyzer.js";

export const analyze = (req, res) => {
  const { text } = req.body;

  const result = analyzeText(text);

  res.json(result);
};