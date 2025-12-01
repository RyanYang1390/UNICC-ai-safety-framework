# Quick Start Guide - Mac Testing

## 🚀 Start the Application (3 Steps)

### 1. Open Terminal
- Press `Cmd + Space` to open Spotlight
- Type "Terminal" and press Enter

### 2. Navigate to Project
```bash
cd ~/Desktop/AISafetyFramework
```

### 3. Start Server
```bash
npm run dev
```

Wait for: `➜  Local:   http://localhost:5000/`

### 4. Open Browser
- Open Chrome, Safari, or Firefox
- Go to: `http://localhost:5000`

---

## ✅ Quick Test Checklist (5 Minutes)

### Step 0: Framework Selection
- [ ] Dashboard shows framework selection card
- [ ] Select "UN Integrated Framework"
- [ ] Verify "Selected" badge appears

### Step 1: Register System
- [ ] Click "Register AI System" (sidebar)
- [ ] Fill in:
  - Name: `Test System`
  - Agency: `UNHCR`
  - Description: `Test description`
- [ ] Click "Register System"
- [ ] Verify toast notification appears

### Step 2: Risk Assessment
- [ ] Go to "Risk Assessment" page
- [ ] Select your system
- [ ] Select framework
- [ ] Use risk classification (Domain × CCL for UN)
- [ ] Verify tier badge updates

### Step 3: Documentation
- [ ] Go to "Documentation" page
- [ ] Verify required documents shown
- [ ] Upload a file (optional)
- [ ] Click "Save Documentation"

### Step 4: Automated Audit
- [ ] Go to "Dashboard"
- [ ] Click "Launch Audit"
- [ ] Watch animation (6-8 seconds)
- [ ] Verify results displayed
- [ ] Close dialog

### Step 5: ASRB Review
- [ ] Go to "Testing Protocols"
- [ ] Select system
- [ ] Click "Submit for ASRB Review"
- [ ] Go to "ASRB Review" page
- [ ] Approve or reject system

### Step 6: Generate Report
- [ ] Go to "Risk Assessment"
- [ ] Select system
- [ ] Click "Generate" button
- [ ] Verify PDF downloads
- [ ] Open PDF and verify content

### Step 7: Monitoring
- [ ] Go to "Monitoring" page
- [ ] Verify system status
- [ ] Click "Trigger Re-evaluation"
- [ ] Verify timestamp updates

---

## 🔍 Verify LocalStorage

1. Open DevTools: `F12` or `Cmd + Option + I`
2. Go to: **Application** → **Local Storage** → `http://localhost:5000`
3. Verify these keys exist:
   - `frameworkChoice`
   - `projectInfo`
   - `riskTier`
   - `auditResults`
   - `asrbStatus`
   - `reportGeneratedAt`

---

## 🐛 Troubleshooting

### Server won't start?
```bash
# Check if port is in use
lsof -i :5000

# Kill process if needed
kill -9 [PID]

# Try again
npm run dev
```

### Page not loading?
- Check Terminal for errors
- Check browser console (F12)
- Clear cache: `Cmd + Shift + R`

### PDF not downloading?
- Check browser download settings
- Check browser console for errors
- Try Chrome browser

---

## 📝 Notes

- All data stored in browser localStorage
- No backend/database required
- PDF generation is client-side
- Refresh page to verify persistence

---

**For detailed testing instructions, see: `MAC_TESTING_GUIDE.md`**







