
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDailyCoachMessage = async (missionTitle: string, userLevel: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é o Mentor do 'Código da Liberdade'. O usuário está no nível ${userLevel} e precisa completar a missão de hoje: "${missionTitle}". Dê uma frase curta, agressiva e motivadora para ele parar de procrastinar e agir agora. Máximo 20 palavras. Use um tom de 'Dono'.`,
      config: {
        temperature: 0.9,
      }
    });
    return response.text || "O topo é solitário, mas a vista é melhor. Vá e vença.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Donos não dão desculpas. Execute o plano.";
  }
};

export const chatWithMentor = async (history: { role: 'user' | 'model', text: string }[], message: string) => {
    try {
        const chat = ai.chats.create({
            model: 'gemini-3-flash-preview',
            config: {
                systemInstruction: "Você é o Mentor Supremo do Código da Liberdade. Seu objetivo é ajudar o usuário a atingir a liberdade financeira e mental. Seja direto, prático, motivador e por vezes duro. Não aceite desculpas. Fale em Português do Brasil.",
            }
        });

        // We simulate history by sending the last few messages if needed, 
        // but sendMessage handles simple turns well.
        const response = await chat.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Chat Error:", error);
        return "Tivemos um problema técnico, mas você não deve ter problemas com sua disciplina. Tente novamente mais tarde.";
    }
}
