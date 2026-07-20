import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Safe lazy initialization of Gemini API client
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey || "MOCK_KEY",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Mock WooCommerce Products and Orders Database inside Server memory for full-stack integration
  let wcMockOrders: any[] = [];
  
  // API Route for WooCommerce Products Mock Sync Interface
  app.get("/api/wc/products", (req, res) => {
    res.json({
      success: true,
      engine: "WooCommerce v8.9.x Integration Module",
      message: "Fetched standard WC products metadata mapping",
      tables_affected: ["wp_posts", "wp_postmeta"],
      timestamp: new Date().toISOString()
    });
  });

  app.post("/api/wc/orders", (req, res) => {
    const orderData = req.body;
    const mockWcOrderId = "WC-" + Math.floor(100000 + Math.random() * 900000);
    const mockWcInvoiceId = "INV-" + Math.floor(50000 + Math.random() * 50000);
    
    const newOrderRecord = {
      wc_order_id: mockWcOrderId,
      sepidar_invoice_no: mockWcInvoiceId,
      status: "completed",
      payment_method: orderData.payment_method || "b2b_credit_line",
      currency: "IRT",
      total: orderData.total || "0",
      line_items: orderData.line_items || [],
      shipping_method: orderData.shipping_method || "express",
      meta_data: orderData.meta_data || [],
      created_at: new Date().toISOString()
    };
    
    wcMockOrders.push(newOrderRecord);

    res.json({
      success: true,
      message: "Order successfully synchronized into WooCommerce & Sepidar",
      wc_order_id: mockWcOrderId,
      sepidar_invoice_no: mockWcInvoiceId,
      sepidar_status: "SUCCESS",
      database_records: [
        { table: "wp_posts", id: mockWcOrderId, status: "inserted" },
        { table: "wp_woocommerce_order_items", status: "created" },
        { table: "wp_postmeta", status: "updated_metadata" }
      ],
      payload: newOrderRecord
    });
  });

  // API Route for Sepidar ERP direct synchronization
  app.post("/api/sepidar/sync", (req, res) => {
    const { action, productsCount } = req.body;
    const responseId = "SEP-SYNC-" + Math.floor(1000 + Math.random() * 9000);
    
    res.json({
      success: true,
      sync_token: responseId,
      gateway: "SOAP-XML WebService Endpoint 3.0",
      erp_tables_mapped: ["CustomerBalances", "InventoryLevels", "PricesList"],
      logs: [
        {
          timestamp: new Date().toISOString(),
          log_fa: `ارتباط ایمن با سرور مالی سپیدار برقرار شد. کد وضعیت: ۲۰۰`,
          log_en: `Secure connection established with Sepidar ERP. Status code 200`
        },
        {
          timestamp: new Date().toISOString(),
          log_fa: `تعداد ${productsCount || 10} کالا با جداول انبار سپیدار همسان‌سازی شدند.`,
          log_en: `Synchronized ${productsCount || 10} products with central Sepidar warehouse.`
        },
        {
          timestamp: new Date().toISOString(),
          log_fa: `سقف اعتبار همکاران B2B مجدداً محاسبه و جدول مشتریان بروز شد.`,
          log_en: `Recalculated B2B customer credit thresholds and updated database records.`
        }
      ]
    });
  });

  // API Route for Gemini Chat Proxy
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      if (!apiKey) {
        return res.json({ 
          reply: `⚠️ کلید امنیتی Gemini API در بخش تنظیمات (Secrets) یافت نشد. لطفاً ابتدا کلید GEMINI_API_KEY را به فایل .env یا Secrets اضافه کنید.
          
          Meanwhile, I can tell you that YadakB2B is ready to assist you! When the API key is active, I will answer all your questions dynamically.`
        });
      }

      // Compile conversation context
      let prompt = "";
      if (history && Array.isArray(history)) {
        history.forEach((h: any) => {
          const roleName = h.role === 'user' ? 'User' : 'Assistant';
          prompt += `${roleName}: ${h.content}\n`;
        });
      }
      prompt += `User: ${message}\nAssistant:`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt || message,
        config: {
          systemInstruction: `You are YadakB2B AI Assistant (یاور یدک), a helpful, premium, highly knowledgeable AI support agent for YadakB2B auto parts wholesaling platform.
You assist premium business customers (such as car garages, parts retailers, and wholesalers) with technical questions about auto parts (OEM codes, compatibility, brands, car diagnostics), how to use the YadakB2B portal, and general automotive queries.
Respond in the language of the user's message (Persian/Farsi or English). Be polite, expert, and professional. Use markdown formatting to make your answers structured, elegant, and readable.`,
        }
      });

      return res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      return res.status(500).json({ error: error.message || "An error occurred with Gemini API" });
    }
  });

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
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
