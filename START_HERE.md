# 🚀 START HERE - Quick Start Guide

## ✅ Fixed: 403 Error Resolved!

The server now works without a database and uses port 3000 to avoid macOS AirPlay Receiver conflicts.

---

## 📋 Quick Start (3 Steps)

### Step 1: Open Terminal
- Press `Cmd + Space`
- Type "Terminal"
- Press Enter

### Step 2: Start Server
```bash
cd ~/Desktop/AISafetyFramework
PORT=3000 npm run dev
```

### Step 3: Open Browser
- Go to: **http://localhost:3000**
- You should see the Dashboard! 🎉

---

## 🎯 What Was Fixed

1. ✅ **Database requirement removed** - Works without DATABASE_URL
2. ✅ **Mock storage implemented** - In-memory storage for development
3. ✅ **Port 3000 used** - Avoids macOS AirPlay Receiver on port 5000
4. ✅ **Server binding fixed** - Uses localhost properly

---

## 📚 Testing Guides

- **Quick Start**: `QUICK_START.md`
- **Detailed Testing**: `MAC_TESTING_GUIDE.md`
- **Troubleshooting**: `FIX_403_ERROR.md`

---

## 🧪 Quick Test

1. Start server: `PORT=3000 npm run dev`
2. Open: `http://localhost:3000`
3. Select framework on Dashboard
4. Register an AI system
5. Complete the workflow!

---

## ⚠️ Important Notes

- **Server runs on port 3000** (not 5000)
- **No database required** - Uses mock storage
- **Data persists in browser localStorage**
- **PDF generation works** - Uses jsPDF

---

## 🐛 Troubleshooting

### Server won't start?
```bash
# Check if port is in use
lsof -i :3000

# Kill process if needed
kill -9 [PID]

# Try again
PORT=3000 npm run dev
```

### Still getting errors?
- Check Terminal for error messages
- Check browser console (F12)
- Verify Node.js is installed: `node --version`

---

## ✅ Success Indicators

When everything works, you should see:
- ✅ Server starts: `serving on http://localhost:3000`
- ✅ Browser loads: Dashboard appears
- ✅ No console errors
- ✅ All pages accessible

---

**You're all set! Start testing now!** 🎉







