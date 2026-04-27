import express from "express";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import { HttpsProxyAgent } from "https-proxy-agent";
import path from "path";
import cors from "cors";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Proxy Checker Endpoint
  app.post("/api/check-site", async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: "URL is required" });

    try {
      const startTime = Date.now();
      const targetUrl = url.startsWith('http') ? url : `https://${url}`;
      const response = await axios.get(targetUrl, { timeout: 8000 });
      const latency = Date.now() - startTime;

      res.json({
        alive: true,
        status: response.status,
        latency,
        message: "Site is active"
      });
    } catch (error: any) {
      res.json({
        alive: false,
        error: error.message || "Connection failed",
        latency: null
      });
    }
  });

  app.post("/api/check-proxy", async (req, res) => {
    const { proxy } = req.body; // Expects "host:port" or "user:pass@host:port"
    
    if (!proxy) {
      return res.status(400).json({ error: "No proxy provided" });
    }

    const testUrl = "http://ip-api.com/json/?fields=status,message,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,query";
    
    try {
      // Basic formatting handle
      let proxyUrl = proxy.includes("://") ? proxy : `http://${proxy}`;
      const agent = new HttpsProxyAgent(proxyUrl);
      
      const startTime = Date.now();
      const response = await axios.get(testUrl, {
        httpsAgent: agent,
        httpAgent: agent,
        timeout: 10000, // 10 second timeout
      });
      const latency = Date.now() - startTime;

      const data = response.data;
      
      if (data.status === "fail") {
        throw new Error(data.message || "IP API failed");
      }

      res.json({
        alive: true,
        latency,
        ip: data.query,
        country: data.country,
        countryCode: data.countryCode,
        isp: data.isp,
        isVietnam: data.countryCode === "VN",
        details: data
      });
    } catch (error: any) {
      res.json({
        alive: false,
        error: error.message || "Connection timed out",
        proxy: proxy
      });
    }
  });

  // Pentest Report Mock Data (Real apps would fetch from DB)
  app.get("/api/reports", (req, res) => {
    res.json([
      {
        id: "RPT-001",
        date: "2024-04-26",
        title: "Weekly Network Scan - Branch A",
        severity: "High",
        status: "Completed",
        findings: 12
      },
      {
        id: "RPT-002",
        date: "2024-04-25",
        title: "Web App Pen-test (eCommerce)",
        severity: "Critical",
        status: "In Progress",
        findings: 8
      },
      {
        id: "RPT-003",
        date: "2024-04-24",
        title: "Firewall Configuration Audit",
        severity: "Medium",
        status: "Review",
        findings: 4
      }
    ]);
  });

  // Vite middleware setup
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
