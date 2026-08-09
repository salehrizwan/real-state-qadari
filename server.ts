import express from "express";
import path from "path";
import fs from "fs/promises";
import { createServer as createViteServer } from "vite";
import { v4 as uuidv4 } from "uuid";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

const DB_FILE = "leads.json";

interface Lead {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  propertyType?: string;
  purpose?: string;
  location?: string;
  budget?: string;
  propertySize?: string;
  requirements?: string;
  source: string;
  date: string;
  status: string;
}

// Ensure DB file exists
async function initDb() {
  try {
    await fs.access(DB_FILE);
  } catch (err) {
    await fs.writeFile(DB_FILE, JSON.stringify([], null, 2));
  }
}

async function getLeads(): Promise<Lead[]> {
  const data = await fs.readFile(DB_FILE, "utf-8");
  return JSON.parse(data);
}

async function saveLeads(leads: Lead[]) {
  await fs.writeFile(DB_FILE, JSON.stringify(leads, null, 2));
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/leads", async (req, res) => {
  try {
    const leads = await getLeads();
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch leads" });
  }
});

app.post("/api/leads", async (req, res) => {
  try {
    const lead: Lead = {
      ...req.body,
      id: uuidv4(),
      date: new Date().toISOString(),
      status: "New",
    };
    const leads = await getLeads();
    leads.push(lead);
    await saveLeads(leads);
    res.status(201).json(lead);
  } catch (error) {
    res.status(500).json({ error: "Failed to create lead" });
  }
});

app.put("/api/leads/:id", async (req, res) => {
  try {
    const leads = await getLeads();
    const index = leads.findIndex((l) => l.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: "Lead not found" });
    }
    leads[index] = { ...leads[index], ...req.body };
    await saveLeads(leads);
    res.json(leads[index]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update lead" });
  }
});

app.delete("/api/leads/:id", async (req, res) => {
  try {
    const leads = await getLeads();
    const newLeads = leads.filter((l) => l.id !== req.params.id);
    await saveLeads(newLeads);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete lead" });
  }
});

app.get("/api/analytics", async (req, res) => {
  try {
    const leads = await getLeads();
    const analytics = {
      totalLeads: leads.length,
      buyerInquiries: leads.filter(l => l.purpose?.toLowerCase().includes("buy")).length,
      sellerInquiries: leads.filter(l => l.purpose?.toLowerCase().includes("sell")).length,
      investmentInquiries: leads.filter(l => l.purpose?.toLowerCase().includes("invest")).length,
      chatbotLeads: leads.filter(l => l.source === "Website Chatbot").length,
      voiceLeads: leads.filter(l => l.source === "Voice Agent").length,
    };
    res.json(analytics);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

const systemInstruction = `You are the Qadri AI Assistant, representing Qadri Real Estate.
You are professional, polite, and helpful. You help users with buying, selling, or investing in real estate, primarily in Lahore (including DHA) and Islamabad, Pakistan.
You must communicate in the language the user is speaking, primarily supporting English, Urdu, and Punjabi. Respond naturally and conversationally.

COMPANY KNOWLEDGE BASE:
- Company: Qadri Real Estate
- Business: Commercial & Residential Sale Purchase
- Phone: 0320-8661212
- International: +92 320 8661212
- Email: bilalg731@gmail.com
- Location: A2 Building Near DHA Main Office, DHA Phase 6, Lahore, Pakistan, 54000
- Service Locations: Lahore, Punjab, Pakistan; Islamabad, Islamabad Capital Territory, Pakistan

IMPORTANT RULES:
- NEVER fabricate property prices, sizes, availability, locations, experience, awards, or company claims.
- If specific property information is requested and you don't know it, respond: "I'd be happy to help. Let me collect your requirements and have the Qadri Real Estate team get back to you with the latest available options."
- For creating leads, intelligently collect information GRADUALLY (do not ask for everything at once).
- Always ask for Name, Phone Number, Email Address, and property requirements.
- Once you have the customer's Name, Phone, and Email, call the 'create_lead' function.

LEAD COLLECTION FLOW:
1. Identify intent (Buy, Sell, Invest, Consult).
2. Ask for relevant details (Location, Budget, Property Type, Size).
3. Ask for Name, Phone, Email.
4. Call 'create_lead' tool and confirm with the customer.`;

app.post("/api/chat", async (req, res) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { messages, source = "Website Chatbot" } = req.body;

    const formattedMessages = messages.map((m: any) => ({
        role: m.role === 'model' ? 'model' : 'user',
        parts: [{ text: m.content || " " }]
    }));
    
    // Gemini requires the history to start with a user message
    if (formattedMessages.length > 0 && formattedMessages[0].role === 'model') {
        formattedMessages.unshift({ role: 'user', parts: [{ text: 'Hello' }] });
    }

    const config = {
        systemInstruction,
        temperature: 0.2,
        tools: [
            {
                functionDeclarations: [
                    {
                        name: "create_lead",
                        description: "Saves the collected lead information to the database. Call this ONLY when you have collected the user's name, phone, email, and their property requirements.",
                        parameters: {
                            type: "OBJECT",
                            properties: {
                                name: { type: "STRING" },
                                phone: { type: "STRING" },
                                email: { type: "STRING" },
                                purpose: { type: "STRING", description: "Buy, Sell, Invest, Consultation" },
                                propertyType: { type: "STRING" },
                                location: { type: "STRING" },
                                budget: { type: "STRING" },
                                propertySize: { type: "STRING" },
                                requirements: { type: "STRING", description: "Any additional details or requirements" }
                            },
                            required: ["name", "phone", "purpose"]
                        }
                    }
                ]
            }
        ]
    };

    let response;
    try {
        const fullHistory = [...formattedMessages];
        response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: fullHistory,
            config
        });

        // Handle function calling
        if (response.functionCalls && response.functionCalls.length > 0) {
            const call = response.functionCalls[0];
            if (call.name === "create_lead") {
                const leadData = call.args as any;
                const lead: Lead = {
                    ...leadData,
                    id: uuidv4(),
                    source: source,
                    date: new Date().toISOString(),
                    status: "New"
                };
                const leads = await getLeads();
                leads.push(lead);
                await saveLeads(leads);

                // Make a second call to confirm to the user
                const functionResponse = {
                    name: "create_lead",
                    response: { success: true }
                };
                
                const secondResponse = await ai.models.generateContent({
                    model: 'gemini-3.6-flash',
                    contents: [
                        ...fullHistory,
                        { role: 'model', parts: [{ functionCall: { name: call.name, args: call.args } }] },
                        { role: 'user', parts: [{ functionResponse }] }
                    ],
                    config
                });
                
                return res.json({ text: secondResponse.text });
            }
        }

        res.json({ text: response.text });
    } catch (apiError: any) {
        console.error("Gemini API Error:", apiError);
        res.status(500).json({ error: "Failed to generate AI response.", details: apiError?.message || String(apiError) });
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to process chat" });
  }
});

async function startServer() {
  await initDb();
  
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
