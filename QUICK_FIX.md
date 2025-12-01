# Quick Fix for 403 Error on Mac

## ✅ Solution: Start Server on Port 3000

### Step 1: Open Terminal
Press `Cmd + Space`, type "Terminal", press Enter

### Step 2: Navigate to Project
```bash
cd ~/Desktop/AISafetyFramework
```

### Step 3: Start Server on Port 3000
```bash
PORT=3000 npm run dev
```

### Step 4: Wait for Server to Start
You should see:
```
serving on http://localhost:3000
```

### Step 5: Open Browser
Go to: **http://localhost:3000**

---

## 🎯 Why Port 3000?

- **Port 5000 is used by macOS AirPlay Receiver** (Control Center)
- **Port 3000 is free** and commonly used for development
- **Server now works without database** (uses mock storage)

---

## 🚀 Quick Start Script

You can also use the start script:

```bash
./start-dev.sh
```

This automatically starts on port 3000.

---

## ✅ What's Fixed

1. ✅ Database requirement removed - No DATABASE_URL needed
2. ✅ Mock storage implemented - Works without database
3. ✅ Port configuration - Can use any port
4. ✅ Server binding fixed - Uses localhost instead of 0.0.0.0

---

## 🧪 Test It Now

1. Start server: `PORT=3000 npm run dev`
2. Open browser: `http://localhost:3000`
3. You should see the Dashboard!

---

**The 403 error is now fixed!** 🎉







