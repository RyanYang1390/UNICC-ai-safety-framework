# Testing Guide - UN AI Safety Testing Framework Demo

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5000` (or the port shown in your terminal).

---

## ✅ Complete Workflow Testing

Follow this step-by-step workflow to test all features:

### **Step 1: Framework Selection & System Registration**

1. **Navigate to "AI Systems" page** (left sidebar)
2. **Click "Register New System"** button
3. **Fill in the form:**
   - System Name: `Test AI System`
   - UN Agency: `UNHCR`
   - System Owner: `John Doe`
   - Description: `Test system for compliance evaluation`
   - System Type: `NLP / Language Processing`
   - Initial Risk Tier: `Tier 2 – Moderate Impact`
4. **Click "Register System"**
5. **Verify:** Toast notification appears confirming registration

**Check localStorage:**
- Open browser DevTools (F12) → Application → Local Storage
- Verify `projectInfo` is saved with system details
- Verify `aiSystems` array contains the new system

---

### **Step 2: Risk Assessment & Tier Classification**

1. **Navigate to "Risk Assessment" page**
2. **Select the registered system** from the dropdown
3. **Select Framework:**
   - Try each framework:
     - `UN Framework (Tier-Based)`
     - `EU AI Act (High-Risk Compliance)`
     - `NIST AI RMF (Process Phases)`
4. **Select Risk Tier:**
   - Choose `Tier 3 – High Impact`
   - Verify the badge updates correctly
   - Verify Tier 4 shows: `Tier 4 – Prohibited (Unacceptable Risk)`
5. **Toggle Compliance Status:**
   - Click on compliance indicators (Pass/Review/Fail) in the table
   - Verify status cycles: Pass → Review → Fail → Pass
6. **Click "Save Draft"**
7. **Verify:** Toast notification appears

**Check localStorage:**
- `frameworkChoice` = selected framework
- `riskTier` = selected tier
- `complianceResults` = JSON array of principles with statuses

---

### **Step 3: Automated Audit (Evaluator Agent Animation)**

1. **Navigate to "Dashboard" page**
2. **Click "Launch Audit"** button (appears after system registration)
3. **Watch the 3-step evaluator agent animation:**
   - 🔍 **Auditor Initiating Tests** (2 seconds)
   - 🎯 **Target Responding** (2 seconds)
   - ⚖️ **Judge Reviewing Results** (2 seconds)
4. **Verify:** Detailed audit logs appear below
5. **Wait for completion** (~6-8 seconds total)
6. **Verify:** Success message appears

**Expected Behavior:**
- Progress bar animates smoothly
- Each phase displays with icon and message
- Audit logs show timestamps
- Final completion message appears

---

### **Step 4: Testing Protocols**

1. **Navigate to "Testing Protocols" page**
2. **Select the registered system** from dropdown
3. **Verify:** Four protocols appear:
   - Govern Function
   - Map Function
   - Measure Function
   - Manage Function
4. **Complete protocol steps:**
   - Click checkboxes to mark steps as complete
   - Verify progress bars update
   - Verify overall progress percentage updates
5. **Click "Submit for ASRB Review"** button at bottom
6. **Verify:** Toast notification appears

**Check localStorage:**
- `asrbStatus` = "Submitted for Review"
- `asrbTimestamp` = ISO timestamp

**Note:** This replaces the old "Export Report" button - verify there's only one submission button.

---

### **Step 5: ASRB Review**

1. **Navigate to "ASRB Review" page**
2. **Verify:** System appears in "Pending Review" tab
3. **Click "Review Details"** button
4. **Fill in review form:**
   - Reviewer Name: `Jane Smith`
   - Review Comments: `System meets all requirements`
5. **Click either:**
   - **"Approve"** - System is approved
   - **"Reject"** - System requires revisions
6. **Verify:** Toast notification appears
7. **Check "Review History" tab** - Verify review appears

**Check localStorage:**
- `asrbStatus` = "Approved" or "Rejected"
- `asrbDecision` = "approved" or "rejected"
- `asrbComments` = review comments (if provided)

---

### **Step 6: Report Generation**

1. **Navigate to "Risk Assessment" page**
2. **Select the system** (if not already selected)
3. **Verify framework and tier are set**
4. **Scroll to "Generate Report" card** (right sidebar)
5. **Click "Generate" button**
6. **Verify:** 
   - HTML report downloads automatically
   - File name format: `[ReportTitle]_YYYY-MM-DD.html`
   - Toast notification appears

**Test Framework-Specific Titles:**
- **UN Framework** → Report title: `UNICC AI Safety Case Report`
- **EU AI Act** → Report title: `Declaration of Conformity`
- **NIST AI RMF** → Report title: `RMF Assessment Summary`

**Open the downloaded report and verify:**
- ✅ Correct framework-specific title
- ✅ System information (name, agency, tier)
- ✅ Compliance table with Pass/Review/Fail statuses
- ✅ ASRB Review section (if reviewed)
- ✅ Residual Risk Statement
- ✅ Timestamp

**Check localStorage:**
- `reportGeneratedAt` = ISO timestamp

---

## 🔍 Feature-Specific Testing

### **Tier Labels Verification**

Test that Tier 4 displays correctly everywhere:
- ✅ Dashboard → Risk Tier Distribution
- ✅ Systems page → Filter dropdown
- ✅ Risk Assessment → Tier selector
- ✅ System Registration → Tier selector
- ✅ Risk Badge component

**Expected:** `Tier 4 – Prohibited (Unacceptable Risk)`

---

### **localStorage Persistence Testing**

1. **Complete workflow** (Steps 1-6 above)
2. **Refresh the page** (F5)
3. **Verify data persists:**
   - System selection remains
   - Framework choice remains
   - Risk tier remains
   - Compliance results remain
   - ASRB status remains

**Check in DevTools:**
```javascript
// In browser console:
localStorage.getItem('frameworkChoice')
localStorage.getItem('riskTier')
localStorage.getItem('complianceResults')
localStorage.getItem('asrbStatus')
localStorage.getItem('projectInfo')
localStorage.getItem('reportGeneratedAt')
```

---

### **UI Consistency Testing**

1. **Button Consistency:**
   - All buttons should have consistent styling
   - Hover effects work correctly
   - Disabled states are clear

2. **Spacing:**
   - Headers have proper spacing (0.75-1rem from buttons)
   - Cards have consistent padding
   - No overlapping text

3. **Dark/Light Mode:**
   - Toggle theme (top right)
   - Verify all components adapt correctly
   - Verify colors maintain contrast

---

### **Responsive Design Testing**

1. **Resize browser window:**
   - Test mobile view (< 768px)
   - Test tablet view (768px - 1024px)
   - Test desktop view (> 1024px)

2. **Verify:**
   - Sidebar collapses on mobile
   - Cards stack vertically on small screens
   - Tables scroll horizontally on mobile
   - Buttons remain accessible

---

## 🐛 Common Issues & Solutions

### **Issue: Report doesn't download**
- **Solution:** Check browser popup blocker settings
- **Solution:** Verify system is selected before generating

### **Issue: localStorage not persisting**
- **Solution:** Check browser DevTools → Application → Local Storage
- **Solution:** Ensure cookies/localStorage are enabled
- **Solution:** Try in incognito mode (some extensions block localStorage)

### **Issue: Evaluator animation not showing**
- **Solution:** Ensure dialog is fully open
- **Solution:** Check browser console for errors
- **Solution:** Verify system is registered first

### **Issue: ASRB review not appearing**
- **Solution:** Ensure system status is "pending-review"
- **Solution:** Check Testing Protocols page - did you submit?
- **Solution:** Refresh the ASRB page

---

## 📊 Expected Results Summary

After completing the full workflow, you should have:

✅ **1 registered AI system**
✅ **Framework selected** (UN/EU/NIST)
✅ **Risk tier assigned** (Tier 1-4)
✅ **Compliance assessment completed** (Pass/Review/Fail for each principle)
✅ **Automated audit executed** (3-phase animation completed)
✅ **Testing protocols submitted** (at least some steps completed)
✅ **ASRB review completed** (Approved or Rejected)
✅ **Report generated** (Framework-specific HTML report downloaded)
✅ **All data persisted** in localStorage

---

## 🧪 Browser Testing

Test in multiple browsers:
- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari (if on Mac)

---

## 📝 Notes

- All data is stored in **localStorage** (no backend database required)
- Reports are generated as **HTML files** (can be printed to PDF)
- The application works **offline** after initial load
- No external API calls required for core functionality

---

## 🎯 Quick Test Checklist

- [ ] System registration works
- [ ] Framework selection persists
- [ ] Tier 4 label shows "(Unacceptable Risk)"
- [ ] Compliance status toggles work
- [ ] Evaluator agent animation shows 3 phases
- [ ] Testing protocols can be completed
- [ ] ASRB review submission works
- [ ] Report generation downloads correctly
- [ ] Report title matches framework
- [ ] localStorage persists on refresh
- [ ] Dark/light mode toggle works
- [ ] Responsive design works on mobile

---

Happy Testing! 🚀







