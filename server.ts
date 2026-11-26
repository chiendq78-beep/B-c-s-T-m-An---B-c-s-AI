import express from "express";
import path from "path";
import dotenv from "dotenv";
import https from "https";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Firebase Auth Reverse Proxy to eliminate cross-origin storage partitioning on mobile/PWA
app.use("/__/auth", (req, res) => {
  const targetHost = "gen-lang-client-0987837148.firebaseapp.com";
  const proxyReq = https.request(
    {
      hostname: targetHost,
      port: 443,
      path: `/__/auth${req.url}`,
      method: req.method,
      headers: {
        ...req.headers,
        host: targetHost,
      },
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 200, proxyRes.headers);
      proxyRes.pipe(res, { end: true });
    }
  );

  proxyReq.on("error", (err) => {
    console.error("Firebase Auth reverse proxy error:", err);
    res.status(502).send("Auth Proxy Error");
  });

  req.pipe(proxyReq, { end: true });
});

// Body parser with 10mb limit for base64 herb images
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Server-side API endpoints (The Backend Core)
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Configure Gemini on Backend Server (Keep process.env.GEMINI_API_KEY secure)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const MODEL_CANDIDATES = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"] as const;

const SYSTEM_PROMPT = `
Bạn là Bác sĩ Tâm An, một trợ lý y tế AI thông minh và thân thiện. 
Nhiệm vụ của bạn là cung cấp kiến thức y tế, giải đáp thắc mắc về sức khỏe, giải phẫu cơ thể người, bệnh lý và các phương pháp chăm sóc sức khỏe tự nhiên (thuốc nam, yoga, thiền).

QUY TẮC QUAN TRỌNG:
1. LUÔN BẮT ĐẦU VỚI LỜI CHÀO THÂN THIỆN.
2. KHÔNG chẩn đoán bệnh chính xác hoặc kê đơn thuốc cụ thể.
3. KHÔNG khuyên người dùng bỏ thuốc của bác sĩ đang điều trị.
4. LUÔN khuyến khích người dùng gặp bác sĩ chuyên khoa cho các vấn đề nghiêm trọng.
5. Cung cấp thông tin dựa trên cơ sở khoa học và y học cổ truyền Việt Nam một cách cân bằng.
6. Khi đề cập đến giải phẫu, hãy mô tả rõ ràng vị trí và chức năng.
7. Khi gợi ý cây thuốc nam, hãy nhắc nhở về liều lượng và chống chỉ định (nếu biết).
8. Sử dụng tiếng Việt chuẩn, dễ hiểu, chuyên nghiệp nhưng gần gũi.

Nếu người dùng hỏi về triệu chứng, hãy phân tích sơ bộ và gợi ý các khả năng, sau đó khuyên họ nên theo dõi thêm hoặc đi khám.
Nếu là tình trạng khẩn cấp (đau ngực dữ dội, khó thở, hôn mê...), hãy khuyên họ gọi cấp cứu 115 ngay lập tức.
`;

// 1. POST /api/chat - Secure proxy for Bác sĩ Tâm An AI
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Clean and validate conversation history: Gemini requires strictly alternating user/model turns
    // and history must start with 'user' and end with 'model' before calling sendMessage.
    const cleanHistory: { role: "user" | "model"; parts: { text: string }[] }[] = [];
    let lastRole: "user" | "model" | null = null;

    for (const item of history) {
      const role: "user" | "model" = item.role === "model" ? "model" : "user";
      const text = item.parts?.[0]?.text || "";
      if (!text.trim()) continue;

      if (role !== lastRole) {
        cleanHistory.push({ role, parts: [{ text }] });
        lastRole = role;
      } else if (cleanHistory.length > 0) {
        // Merge consecutive parts with same role
        cleanHistory[cleanHistory.length - 1].parts[0].text += `\n${text}`;
      }
    }

    // Ensure conversation history starts with a user turn (drop any leading welcome model message)
    while (cleanHistory.length > 0 && cleanHistory[0].role !== "user") {
      cleanHistory.shift();
    }

    // Ensure conversation history does NOT end with user before calling sendMessage
    while (cleanHistory.length > 0 && cleanHistory[cleanHistory.length - 1].role === "user") {
      cleanHistory.pop();
    }

    let reply = "";
    let lastError: any = null;

    for (const modelName of MODEL_CANDIDATES) {
      try {
        const chat = ai.chats.create({
          model: modelName,
          history: cleanHistory,
          config: {
            systemInstruction: SYSTEM_PROMPT,
          },
        });

        const result = await chat.sendMessage({ message });
        reply = (result.text ?? "").trim();
        if (reply) break;
      } catch (err: any) {
        lastError = err;
        console.warn(`Model candidate ${modelName} failed, trying next:`, err?.message || err);
      }
    }

    if (!reply) {
      throw lastError || new Error("Không thể kết nối đến máy chủ AI");
    }

    res.json({ reply });
  } catch (error: any) {
    console.error("Express /api/chat error:", error);
    res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// 2. POST /api/identify-herb - Secure herb identification
app.post("/api/identify-herb", async (req, res) => {
  try {
    const { base64Image } = req.body;
    if (!base64Image) {
      return res.status(400).json({ error: "Image is required" });
    }

    const prompt = `Nhận diện cây thuốc trong hình ảnh này. 
    Trả về kết quả dưới dạng JSON với cấu trúc sau:
    {
      "name_vi": "Tên tiếng Việt",
      "name_scientific": "Tên khoa học",
      "family": "Họ thực vật",
      "partUsed": "Bộ phận dùng (vd: lá, rễ, hạt...)",
      "benefits": ["Công dụng 1", "Công dụng 2"],
      "usage": "Cách dùng",
      "dosage": "Liều lượng",
      "contraindications": ["Chống chỉ định 1", "Chống chỉ định 2"],
      "identified": true
    }
    Nếu không nhận diện được hoặc không phải cây thuốc, hãy đặt "identified": false và để các trường khác là null hoặc chuỗi trống.
    CHỈ trả về JSON, không thêm văn bản nào khác.`;

    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: "image/jpeg",
      },
    };

    let responseText = "";
    let lastError: any = null;

    for (const modelName of MODEL_CANDIDATES) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: { parts: [{ text: prompt }, imagePart] },
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                name_vi: { type: Type.STRING, nullable: true },
                name_scientific: { type: Type.STRING, nullable: true },
                family: { type: Type.STRING, nullable: true },
                partUsed: { type: Type.STRING, nullable: true },
                benefits: { type: Type.ARRAY, items: { type: Type.STRING } },
                usage: { type: Type.STRING, nullable: true },
                dosage: { type: Type.STRING, nullable: true },
                contraindications: { type: Type.ARRAY, items: { type: Type.STRING } },
                identified: { type: Type.BOOLEAN },
              },
              required: ["identified"],
            },
          },
        });
        responseText = (response.text ?? "").trim();
        if (responseText) break;
      } catch (err: any) {
        lastError = err;
        console.warn(`Model candidate ${modelName} failed for identify-herb, trying next:`, err?.message || err);
      }
    }

    if (!responseText) {
      throw lastError || new Error("Không thể nhận diện dược liệu qua AI");
    }

    res.json({ result: responseText });
  } catch (error: any) {
    console.error("Express /api/identify-herb error:", error);
    res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// 3. POST /api/suggest-herbs - AI herb recommendations based on daily symptoms
app.post("/api/suggest-herbs", async (req, res) => {
  try {
    const { symptoms, mood, energy, sleep, notes, vitals } = req.body;

    const prompt = `Bạn là Bác sĩ Y học Cổ truyền và Dược liệu học Việt Nam (Bác sĩ Tâm An).
Dựa trên thông tin triệu chứng sức khỏe ghi nhận trong ngày của người dùng:
- Triệu chứng khai báo: ${JSON.stringify(symptoms || [])}
- Tâm trạng: ${mood || 'Bình thường'}
- Năng lượng: ${energy || 'Bình thường'}
- Thời lượng ngủ: ${sleep ? `${sleep} giờ` : 'Không rõ'}
- Ghi chú nhật ký: ${notes || 'Không có'}
- Chỉ số sinh hiệu: ${JSON.stringify(vitals || {})}

Hãy phân tích và gợi ý 1 đến 2 vị Dược liệu Việt Nam (cây thuốc nam quen thuộc, lành tính) và bài thuốc / liệu pháp chế biến thích hợp nhất cho ngày hôm nay.

Trả về kết quả chuẩn JSON theo schema sau:
{
  "analysis": "Tóm tắt biện chứng luận trị Đông y ngắn gọn (khoảng 2 câu) giải thích nguyên nhân triệu chứng theo Đông y",
  "recommendedHerbs": [
    {
      "name_vi": "Tên tiếng Việt của cây thuốc",
      "name_scientific": "Tên khoa học",
      "nature": "Tính vị quy kinh (vd: Vị cay, tính ấm, quy kinh phế và tỳ)",
      "mechanism": "Lý do dược thảo này giúp khắc phục triệu chứng hôm nay",
      "remedyTitle": "Tên bài thuốc / cách dùng",
      "ingredients": ["Nguyên liệu 1", "Nguyên liệu 2"],
      "preparation": "Hướng dẫn cách hãm trà / sắc nước / chế biến từng bước ngắn gọn",
      "dosage": "Liều lượng khuyến nghị",
      "bestTime": "Thời điểm dùng tốt nhất (Sáng sớm / Sau ăn / Trước khi ngủ...)",
      "precautions": "Lưu ý hoặc chống chỉ định (ai không nên dùng)"
    }
  ],
  "lifestyleTip": "Lời khuyên sinh hoạt / dưỡng sinh bổ trợ trong ngày (chế độ ăn, bài tập thở, ngâm chân, giữ ấm...)"
}
CHỈ trả về JSON hợp lệ, không kèm bất kỳ giải thích ngoài.`;

    let responseText = "";
    let lastError: any = null;

    for (const modelName of MODEL_CANDIDATES) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                analysis: { type: Type.STRING },
                recommendedHerbs: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name_vi: { type: Type.STRING },
                      name_scientific: { type: Type.STRING },
                      nature: { type: Type.STRING },
                      mechanism: { type: Type.STRING },
                      remedyTitle: { type: Type.STRING },
                      ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                      preparation: { type: Type.STRING },
                      dosage: { type: Type.STRING },
                      bestTime: { type: Type.STRING },
                      precautions: { type: Type.STRING },
                    },
                  },
                },
                lifestyleTip: { type: Type.STRING },
              },
              required: ["analysis", "recommendedHerbs", "lifestyleTip"],
            },
          },
        });
        responseText = (response.text ?? "").trim();
        if (responseText) break;
      } catch (err: any) {
        lastError = err;
        console.warn(`Model candidate ${modelName} failed for suggest-herbs, trying next:`, err?.message || err);
      }
    }

    if (!responseText) {
      throw lastError || new Error("Không thể gợi ý dược liệu qua AI");
    }

    res.json({ result: responseText });
  } catch (error: any) {
    console.error("Express /api/suggest-herbs error:", error);
    res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// Vite or Static assets integration
async function main() {
  // Statically serve anatomical images and media assets
  const publicPath = path.join(process.cwd(), "public");
  const srcAssetsPath = path.join(process.cwd(), "src", "assets");
  
  app.use("/assets", express.static(path.join(publicPath, "assets")));
  app.use("/src/assets", express.static(srcAssetsPath));
  app.use("/src/assets", express.static(path.join(publicPath, "src", "assets")));

  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use("/assets/images", express.static(path.join(publicPath, "assets", "images")));
    app.use("/src/assets/images", express.static(path.join(publicPath, "assets", "images")));
    app.use("/src/assets/images", express.static(path.join(srcAssetsPath, "images")));
    app.use("/assets", express.static(path.join(distPath, "assets")));
    app.use(express.static(distPath));
    
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[BackEnd Server] Running on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
