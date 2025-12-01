# Troubleshooting - Server Connection Issues

## ✅ Server Setup Complete

Dependencies have been installed. The server should be starting now.

## 🔍 How to Check if Server is Running

### Method 1: Check Terminal Output
Look at your terminal where you ran `npm run dev`. You should see:
```
serving on port 5000
```

### Method 2: Check Browser
1. Open your web browser
2. Try these URLs:
   - `http://localhost:5000`
   - `http://127.0.0.1:5000`
   - `http://0.0.0.0:5000`

### Method 3: Check Port Usage
Run this command in terminal:
```bash
lsof -ti:5000
```
If you see numbers, the port is in use (server is running).

## 🚨 Common Issues & Solutions

### Issue 1: "Cannot GET /" or Blank Page

**Solution:** The server might still be starting. Wait 10-15 seconds and refresh.

**Check:** Look for Vite compilation messages in terminal:
```
VITE v5.x.x  ready in xxx ms
```

### Issue 2: "Connection Refused" or "This site can't be reached"

**Possible causes:**
1. Server isn't running
2. Wrong port
3. Firewall blocking

**Solutions:**
1. **Restart the server:**
   ```bash
   # Stop the server (Ctrl+C in terminal)
   # Then restart:
   npm run dev
   ```

2. **Check if port 5000 is available:**
   ```bash
   lsof -ti:5000
   ```
   If you see output, something is using port 5000.

3. **Try a different port:**
   ```bash
   PORT=3000 npm run dev
   ```
   Then try: `http://localhost:3000`

### Issue 3: "tsx: command not found"

**Solution:** Dependencies weren't installed. Run:
```bash
npm install
```

### Issue 4: Server starts but page is blank

**Check:**
1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab - are files loading?

**Solution:** Clear browser cache and hard refresh:
- Chrome/Edge: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Firefox: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)

### Issue 5: "EADDRINUSE: address already in use"

**Solution:** Port 5000 is already in use. Either:
1. **Kill the process using port 5000:**
   ```bash
   # Find the process
   lsof -ti:5000
   # Kill it (replace PID with the number from above)
   kill -9 PID
   ```

2. **Use a different port:**
   ```bash
   PORT=3000 npm run dev
   ```

## 📋 Step-by-Step Server Start

1. **Open Terminal** in the project directory:
   ```bash
   cd /Users/hongyimac/Desktop/AISafetyFramework
   ```

2. **Install dependencies** (if not done):
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **Wait for these messages:**
   ```
   VITE v5.x.x  ready in xxx ms
   serving on port 5000
   ```

5. **Open browser:**
   - Go to: `http://localhost:5000`
   - Or: `http://127.0.0.1:5000`

## 🔧 Manual Server Start

If automatic start doesn't work, try:

```bash
# 1. Make sure you're in the project directory
cd /Users/hongyimac/Desktop/AISafetyFramework

# 2. Install dependencies
npm install

# 3. Start server
npm run dev

# 4. Wait for "serving on port 5000" message

# 5. Open browser to http://localhost:5000
```

## 🌐 Alternative: Use Replit

If you're on Replit, the server should start automatically. Check:
- The "Run" button in Replit
- The webview panel
- The URL shown in Replit's output

## 📞 Still Having Issues?

1. **Check Node.js version:**
   ```bash
   node --version
   ```
   Should be v18 or higher.

2. **Check npm version:**
   ```bash
   npm --version
   ```

3. **Check for errors in terminal:**
   - Look for red error messages
   - Check if TypeScript compilation fails
   - Check if Vite fails to start

4. **Try clean install:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run dev
   ```

## ✅ Success Indicators

When everything is working, you should see:
- ✅ Terminal shows: `serving on port 5000`
- ✅ Browser loads the application
- ✅ You see the UN AI Safety Testing Framework interface
- ✅ Sidebar navigation appears
- ✅ No errors in browser console (F12)

---

**Need more help?** Check the terminal output for specific error messages and share them for troubleshooting.







