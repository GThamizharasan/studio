"use server";

import { analyzeJobRunAndPrioritize, AnalyzeJobRunAndPrioritizeInput } from "@/ai/flows/job-run-analysis-prioritization";
import { proactiveBugDetection, ProactiveBugDetectionInput } from "@/ai/flows/proactive-bug-detection";
import { aiPoweredSearch, AIPoweredSearchInput } from "@/ai/flows/ai-powered-search";

export const getJobAnalysis = async (input: AnalyzeJobRunAndPrioritizeInput) => {
  try {
    const result = await analyzeJobRunAndPrioritize(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to analyze job run." };
  }
};

export const getBugDetection = async (input: ProactiveBugDetectionInput) => {
  try {
    const result = await proactiveBugDetection(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to analyze logs." };
  }
};

export const getSearchResults = async (input: AIPoweredSearchInput) => {
  try {
    const result = await aiPoweredSearch(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to perform search." };
  }
};
