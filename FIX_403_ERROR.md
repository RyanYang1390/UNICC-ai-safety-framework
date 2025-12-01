# Fix for 403 Error on Mac

## Problem
You're getting a `403 Forbidden` error when accessing `http://localhost:5000` because:
1. **Port 5000 is used by macOS AirPlay Receiver** (Control Center)
2. **Server requires DATABASE_URL** (now fixed with mock storage)

## Solution

### Option 1: Use Port 3000 (Recommended)

1. **Start the server on port 3000:**
   ```bash
   cd ~/Desktop/AISafetyFramework
   PORT=3000 npm run dev
   ```

2. **Or use the start script:**
   ```bash
   ./start-dev.sh
   ```

3. **Open in browser:**
   - Go to: `http://localhost:3000`

### Option 2: Disable AirPlay Receiver (to use port 5000)

1. **Open System Settings** (System Preferences)
2. **Go to General → AirDrop & Handoff**
3. **Turn off "AirPlay Receiver"**
4. **Restart the server:**
   ```bash
   npm run dev
   ```

### Option 3: Use a Different Port

You can use any available port:

```bash
PORT=8080 npm run dev
```

Then access: `http://localhost:8080`

## What Was Fixed

1. ✅ **Database requirement removed** - Server now works without DATABASE_URL
2. ✅ **Mock storage implemented** - Uses in-memory storage for development
3. ✅ **Port configuration** - Can use any port via PORT environment variable

## Testing Steps

1. **Start server:**
   ```bash
   cd ~/Desktop/AISafetyFramework
   PORT=3000 npm run dev
   ```

2. **Wait for server to start:**
   ```
   serving on port 3000
   ```

3. **Open browser:**
   - Go to: `http://localhost:3000`

4. **Verify:**
   - Dashboard loads without errors
   - Framework selection works
   - All pages accessible

## Troubleshooting

### Still getting 403?
- Check if port is in use: `lsof -i :3000`
- Kill process if needed: `kill -9 [PID]`
- Try a different port: `PORT=8080 npm run dev`

### Server won't start?
- Check Terminal for error messages
- Verify Node.js is installed: `node --version`
- Install dependencies: `npm install`

### Database errors?
- The server now works without a database
- Mock storage is used automatically
- No DATABASE_URL needed for development

## Next Steps

1. Start server on port 3000
2. Open `http://localhost:3000` in browser
3. Follow the testing guide: `MAC_TESTING_GUIDE.md`

---

**The 403 error should now be fixed!** 🎉







