import Report from "../models/Report.js";

export const createReport = async (req, res) => {
  const { content, type, category } = req.body;

  const report = await Report.create({
    content,
    type,
    category,
    reportedBy: req.user
  });

  res.json(report);
};

export const getReports = async (req, res) => {
  const reports = await Report.find();
  res.json(reports);
};