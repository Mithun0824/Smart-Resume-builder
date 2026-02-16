
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, ATSResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async generateSummary(data: Partial<ResumeData>): Promise<string> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on this candidate's background, write a compelling, professional 3-4 sentence resume summary. Focus on impact and key strengths. 
      Name: ${data.personalInfo?.fullName}
      Target/Current Job Title: ${data.personalInfo?.jobTitle}
      Experience: ${JSON.stringify(data.experience)}
      Skills: ${data.skills?.join(', ')}`,
      config: {
        systemInstruction: "You are an expert career coach and professional resume writer.",
      }
    });
    return response.text || "";
  },

  async optimizeExperienceBullet(bullet: string): Promise<string> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Improve the following resume bullet point to be more impact-oriented using the STAR method (Situation, Task, Action, Result). Use strong action verbs. Keep it to one concise sentence: "${bullet}"`,
    });
    return response.text?.trim() || bullet;
  },

  async analyzeATS(resume: ResumeData, jobDescription: string): Promise<ATSResult> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this resume against the following job description for ATS (Applicant Tracking System) compatibility.
      
      Job Description:
      ${jobDescription}
      
      Resume Data:
      ${JSON.stringify(resume)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "Compatibility score from 0-100" },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Actionable tips to improve the resume" },
            missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Crucial keywords from the job description missing in the resume" },
          },
          required: ["score", "suggestions", "missingKeywords"],
        },
      }
    });

    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      return { score: 0, suggestions: [], missingKeywords: [] };
    }
  }
};
