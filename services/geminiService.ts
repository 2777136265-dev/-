
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getResourceAnalysis = async (resourceTitle: string, description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `资料标题：${resourceTitle}。内容简介：${description}。请作为一名班级学习委员，用轻松自然的语气告诉同学们这份资料的重点在哪里，应该怎么高效复习，最后给同学们加个油。`,
      config: {
        systemInstruction: "你是一个热情、乐于助人的班级学习委员。请用‘咱班’、‘大家’等亲切的称呼进行回复。内容要精炼且具有操作性。"
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI分析获取失败", error);
    return "抱歉，学委 AI 刚才走神了，请稍后再试试吧。";
  }
};

export const getAiExplanation = async (questionTitle: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `题目：${questionTitle}。请作为学委帮同学们解析这道题。`,
      config: {
        systemInstruction: "你是一个资深的学霸学委。"
      }
    });
    return response.text;
  } catch (error) {
    return "解析加载失败。";
  }
};
