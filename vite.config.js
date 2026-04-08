import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';

// Custom Enterprise Audit Logger Plugin
const auditLogger = () => ({
  name: 'audit-logger',
  configureServer(server) {
    // server.middlewares is the correct property in Vite 5+
    server.middlewares.use(async (req, res, next) => {
      if (req.url === '/api/audit-log' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
          try {
            const data = JSON.parse(body);
            // use process.cwd() as fallback for ESM __dirname
            const logPath = path.resolve(process.cwd(), 'CampusSphere_UserLogs.csv');
            const timestamp = new Date().toLocaleString();
            
            // CSV Header if file is new
            if (!fs.existsSync(logPath)) {
              fs.writeFileSync(logPath, 'Timestamp,Action,Name,Email,Role,Department\n');
            }
            
            // Audit Entry
            const entry = `"${timestamp}","${data.action}","${data.name}","${data.email}","${data.role}","${data.department}"\n`;
            
            try {
              fs.appendFileSync(logPath, entry);
              console.log(`[AUDIT] Action [${data.action}] recorded for ${data.name}`);
            } catch (fsErr) {
              if (fsErr.code === 'EBUSY') {
                console.error('\n[SYSTEM ALERT] Excel file is LOCKED! Please CLOSE CampusSphere_UserLogs.csv in your Excel app to continue saving data.\n');
                res.statusCode = 423;
                res.end(JSON.stringify({ error: 'File Locked by another process' }));
                return;
              }
              throw fsErr;
            }
            
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: true }));
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Audit Failed' }));
          }
        });
        return;
      }
      next();
    });
  }
});

export default defineConfig({
  plugins: [react(), tailwindcss(), auditLogger()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        bypass: (req) => {
           // Don't proxy our custom audit endpoint
           if (req.url === '/api/audit-log') return '/api/audit-log';
           return undefined;
        }
      },
    },
  },
});