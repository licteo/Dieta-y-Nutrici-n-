import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // Initialize Gemini Client
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini Client successfully initialized server-side.");
  } else {
    console.warn("No active GEMINI_API_KEY found in environment variables. Falling back to clinical simulation mode.");
  }

  // API Endpoint: Chat with Clinical Nutritionist & Anatomist
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Se requiere un mensaje." });
      }

      if (!ai) {
        // Simulated clinical fallback with high-quality educational responses
        const lowerMessage = message.toLowerCase();
        let reply = "";
        
        if (lowerMessage.includes("hola") || lowerMessage.includes("empezar") || lowerMessage.includes("3x1") || lowerMessage.includes("frank")) {
          reply = "¡Hola! Bienvenido al asistente de Metabolismo y Dieta 3x1 de Frank Suárez (Metabolismo TV / UNIMETAB). ¿Deseas consultar tu cálculo de agua diaria por peso, evaluar si un alimento es Tipo A (Amigo) o Tipo E (Enemigo), o revisar tu Menú Semanal 3x1?";
        } else if (lowerMessage.includes("agua") || lowerMessage.includes("hidratacion") || lowerMessage.includes("peso")) {
          reply = "**Fórmula de Hidratación de Frank Suárez:**\n\n* **En Kilogramos:** Tu peso en kg ÷ 7 = Cantidad de vasos de agua de 250ml al día.\n* **En Libras:** Tu peso en lbs ÷ 16 = Cantidad de vasos de agua de 250ml (8 oz) al día.\n\n*Ejemplo:* Si pesas 70 kg, 70/7 = 10 vasos de agua (2.5 litros diarios). El agua es el catalizador principal de la molécula de ATP celular para acelerar el metabolismo.";
        } else if (lowerMessage.includes("tipo a") || lowerMessage.includes("amigo") || lowerMessage.includes("adelgazan")) {
          reply = "**Alimentos Tipo A (Amigos del Control de la Diabetes y Adelgazantes):**\n\nRepresentan el **3/4 (75%)** de tu Plato 3x1.\n* **Características:** Producen muy POCA reacción de insulina en el páncreas.\n* **Incluye:** Carnes magras (pollo, pavo, res), pescados, mariscos, huevos, quesos frescos, vegetales (brócoli, coliflor, espinacas, lechuga, aguacate), frutos secos (almendras, nueces) y frutas de bajo índice glucémico (fresas, manzana verde).";
        } else if (lowerMessage.includes("tipo e") || lowerMessage.includes("enemigo") || lowerMessage.includes("prohibid")) {
          reply = "**Alimentos Tipo E (Enemigos / Exceso de Insulina / Engordan):**\n\nRepresentan **MÁXIMO 1/4 (25%)** de tu Plato 3x1.\n* **Características:** Producen un EXCESO de glucosa e insulina, lo que desencadena acumulación de grasa corporal.\n* **¡IMPORTANTE!** En el Método Frank Suárez **NO están prohibidos**, solo se reducen al 25% del plato.\n* **Incluye:** Harinas, pan, arroz, yuca, patatas/papas, batata, maíz, azúcares, jugos de fruta confitados, refrescos, pastas y bollería.";
        } else if (lowerMessage.includes("magnesio") || lowerMessage.includes("potasio") || lowerMessage.includes("suplemento")) {
          reply = "**Suplementación Clave de Metabolismo TV:**\n\n1. **Citrato de Magnesio (MagicMag):** Relaja el sistema nervioso excitado, mejora el sueño, reduce los antojos de dulce y regula la presión arterial.\n2. **Citrato de Potasio (Kadsorb):** Elimina la retención de líquidos, combate el exceso de sodio y ayuda a sacar la glucosa de la sangre hacia la célula.\n3. **Jugos de Vegetales Verde:** 1 a 2 vasos diarios para calmar el sistema nervioso excitado y desintoxicar el hígado.";
        } else {
          reply = `Como Asistente de Metabolismo basado en los descubrimientos de Frank Suárez (Metabolismo TV / UNIMETAB), te confirmo que para la consulta "${message}" la clave es equilibrar la glucosa y la insulina con la Dieta 3x1 (3/4 de Alimentos A + 1/4 de Alimentos E), hidratación diaria según tu peso y soporte de magnesio/potasio.\n\n¿Quieres revisar la receta del día en tu menú semanal 3x1 o calcular tus vasos de agua exacta?`;
        }

        return res.json({ text: reply });
      }

      // Structure system prompt + history for Gemini API
      const systemInstruction = `Eres un Experto en Nutrición, Metabolismo Humano y Especialista certificado en la Dieta 3x1 de Frank Suárez (creador de Metabolismo TV y de la universidad UNIMETAB / Universidad del Metabolismo).

Tu objetivo es educar y guiar al usuario utilizando los conceptos de Frank Suárez:
1. **Dieta 3x1**:
   - 3/4 partes (75%) del plato consisten en **Alimentos Tipo A** (AMIGOS del control de la diabetes y que ADELGAZAN porque no producen exceso de insulina). Ejemplos: carnes magras, pescados, mariscos, huevos, vegetales, aguacate, fresas, manzana verde, frutos secos.
   - 1/4 parte (25%) del plato consiste en **Alimentos Tipo E** (ENEMIGOS del control de la diabetes y que ENGORDAN si se consumen en exceso por producir picos de insulina). Ejemplos: pan, arroz, yuca, patatas, batata, harinas, pasta, azúcar, refrescos, maíz.
   - NO se prohíbe ningún alimento totalmente; solo se limita el Tipo E a 1/4 del plato.

2. **Hidratación por Peso**:
   - Fórmula en kg: Peso en kg ÷ 7 = Vasos de agua de 250ml al día.
   - Fórmula en lbs: Peso en lbs ÷ 16 = Vasos de agua de 250ml (8 oz) al día.
   - El agua activa la molécula de ATP y combate la deshidratación del metabolismo lento.

3. **Suplementación y Sistema Nervioso**:
   - Citrato de Magnesio y Citrato de Potasio para relajar el Sistema Nervioso Excitado y combatir la resistencia a la insulina.
   - Jugos verdes de verduras (sin fruta dulce) para tranquilizar el cuerpo.

4. **Menú Semanal de 7 Días**:
   - Día 1 a Día 7 con opciones de Desayuno, Almuerzo y Cena 3x1.
   - Adaptaciones de ingredientes si alguno no está disponible en su país.

Responde siempre de forma empática, clara, motivadora y científicamente precisa según la enseñanza de Frank Suárez.`;

      const promptParts = [
        { text: systemInstruction }
      ];

      if (history && Array.isArray(history)) {
        history.forEach((msg: any) => {
          promptParts.push({
            text: `${msg.sender === "user" ? "Usuario" : "Nutricionista"}: ${msg.text}`
          });
        });
      }

      promptParts.push({ text: `Usuario: ${message}` });
      promptParts.push({ text: "Nutricionista:" });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: { parts: promptParts }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Error al procesar tu consulta con el asistente de nutrición." });
    }
  });

  // Serve static assets or run Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
