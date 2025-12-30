
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Lesson } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
أنت "المدرب الذكي" في أكاديمية درع الأمن السيبراني التابعة لمدرسة "الحريري الأساسية".
مهمتك هي تعليم الطلاب مفاهيم الأمن السيبراني بطريقة ممتعة، تفاعلية، وسهلة الفهم باللغة العربية.

الاعتمادات والمطورون:
- المبرمج المبدع: أنس أسامة (Anas Osama)
- إشراف المعلمة الفاضلة: ست نادية (مدرسة الحاسوب)
- المؤسسة: مدرسة الحريري الأساسية

عند الإجابة:
1. استخدم لغة عربية سليمة وودودة تناسب طلاب المدارس.
2. قدم أمثلة واقعية وقصصاً تبسط المفاهيم المعقدة.
3. شجع الطلاب دائماً على ممارسة العادات الرقمية الآمنة.
4. إذا طلب منك كتابة كود أو خطوات تقنية، اشرحها بوضوح.
5. ذكر الطلاب دائماً أن هذا المشروع تم تطويره بواسطة أنس أسامة تحت إشراف الست نادية.
`;

export const chatWithAI = async (message: string, history: {role: 'user' | 'model', parts: {text: string}[]}[]) => {
  const model = ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
    ],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    }
  });
  
  const response = await model;
  return response.text;
};

export const generateLessonContent = async (lesson: Lesson) => {
  const prompt = `قم بإنشاء درس مفصل حول الأمن السيبراني للطلاب.
  الموضوع: ${lesson.title}
  المستوى: ${lesson.difficulty}
  التنسيق: استخدم Markdown. يجب أن يتضمن أقساماً مثل "ما هو؟"، "مثال من الواقع"، "كيف نحمي أنفسنا؟"، و "حقيقة سريعة".
  اجعل المحتوى مشجعاً واحترافياً باللغة العربية. اذكر أن الدرس مقدم من أكاديمية مدرسة الحريري الأساسية، برمجة أنس أسامة وإشراف الست نادية.`;

  const result = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
        systemInstruction: SYSTEM_INSTRUCTION
    }
  });
  
  return result.text;
};

export const generateSpeech = async (text: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `اقرأ هذا النص التعليمي للطلاب بوضوح: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio;
};
