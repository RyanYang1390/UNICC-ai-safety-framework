# Step-by-Step Testing Guide for Mac

## 🚀 Getting Started

### Step 1: Start the Development Server

1. Open Terminal on your Mac (Applications → Utilities → Terminal)
2. Navigate to the project directory:
   ```bash
   cd ~/Desktop/AISafetyFramework
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Wait for the server to start. You should see output like:
   ```
   VITE v5.x.x  ready in xxx ms
   ➜  Local:   http://localhost:5000/
   ```
5. **Note the URL** (usually `http://localhost:5000`)

### Step 2: Open the Application in Browser

1. Open your web browser (Chrome, Safari, or Firefox)
2. Navigate to: `http://localhost:5000`
3. You should see the UN AI Safety Testing Framework Dashboard

---

## 🧪 Complete Workflow Testing

### **Step 0: Framework Selection**

1. **On the Dashboard**, you should see a "Select Compliance Framework" card at the top
2. **Click the dropdown** and select one of:
   - UN Integrated Framework (default)
   - EU AI Act
   - NIST AI RMF
3. **Verify**: The selected framework should be highlighted with a "Selected" badge
4. **Check localStorage**: 
   - Open DevTools (Press `F12` or `Cmd + Option + I`)
   - Go to **Application** tab → **Local Storage** → `http://localhost:5000`
   - Verify `frameworkChoice` is set to your selected framework

---

### **Step 1: Create New Project (Register AI System)**

1. **Click "Register AI System"** button in the sidebar (top left)
2. **Fill in the form**:
   - **System Name**: `Test AI System`
   - **Agency** (if UN Framework selected): `UNHCR`
   - **Description**: `Test system for compliance evaluation`
   - **Initial Risk Tier**: Select `Tier 2 – Moderate Impact`
3. **Click "Register System"**
4. **Verify**: 
   - Toast notification appears: "System Registered Successfully"
   - System appears in the Dashboard metrics
   - Check localStorage: `projectInfo` and `aiSystems` should contain your system data

---

### **Step 2: Risk Classification**

1. **Navigate to "Risk Assessment"** page (left sidebar)
2. **Select your AI system** from the dropdown
3. **Select Framework** (if different from Step 0):
   - UN Framework (Tier-Based)
   - EU AI Act (High-Risk Compliance)
   - NIST AI RMF (Process Phases)
4. **Test Framework-Specific Risk Classification**:

   **For UN Framework:**
   - You'll see "Domain of Application" and "Critical Capability Level (CCL)" dropdowns
   - Select a domain (e.g., "High Risk Domain")
   - Select a CCL (e.g., "High CCL")
   - **Verify**: Risk tier badge updates automatically based on Domain × CCL

   **For EU AI Act:**
   - You'll see a list of high-risk domain checkboxes
   - Check one or more domains (e.g., "Biometric identification and categorization")
   - **Verify**: Risk tier automatically changes to "Tier 3 – High Impact"

   **For NIST AI RMF:**
   - You'll see "Likelihood" and "Impact" dropdowns
   - Select likelihood (e.g., "High")
   - Select impact (e.g., "High")
   - **Verify**: Risk tier calculates automatically based on Likelihood × Impact

5. **Verify**: Check localStorage - `riskTier` should be set

---

### **Step 3: Documentation & AI Access**

1. **Navigate to "Documentation"** page (left sidebar)
2. **Verify**: The page shows:
   - Current Framework and Risk Tier
   - Required documents based on your framework/tier combination
3. **Upload Documentation** (if required):
   - For UN Framework Tier 2/3: Upload "Data Governance Plan" and "Instructions for Use"
   - For EU High Risk: Upload "Technical Documentation"
   - For NIST: Upload "AI RMF Profile"
   - Click "Browse" and select a file (PDF, DOC, DOCX)
4. **Configure API Access** (if required for your tier):
   - **API Endpoint**: `https://api.example.com/v1/ai-system`
   - **Authentication Method**: `Bearer Token`
   - **API Key**: `test-api-key-12345`
5. **Click "Save Documentation"**
6. **Verify**: 
   - Toast notification appears
   - Check localStorage: `uploadedDocs` and `apiAccessInfo` should contain your data

---

### **Step 4: Automated Audit (Evaluator Agent Simulation)**

1. **Navigate back to "Dashboard"** (left sidebar)
2. **Find the "Automated Compliance Audit" card**
3. **Click "Launch Audit" button**
4. **Watch the animation**:
   - 🔍 Auditor Agent running checks (2 seconds)
   - 🎯 Target Model responding (2 seconds)
   - ⚖️ Judge Agent reviewing results (2 seconds)
   - Progress bar shows audit steps
5. **Wait for completion** (~6-8 seconds total)
6. **Verify**:
   - Audit logs show all steps completed
   - Mock results displayed:
     - Fairness: ✅ Pass / ⚠️ Review / ❌ Fail
     - Transparency: ✅ Pass / ⚠️ Review / ❌ Fail
     - Accountability: ✅ Pass / ⚠️ Review / ❌ Fail
     - Robustness: ✅ Pass / ⚠️ Review / ❌ Fail
     - Security: ✅ Pass / ⚠️ Review / ❌ Fail
     - Privacy: ✅ Pass / ⚠️ Review / ❌ Fail
   - Check localStorage: `auditResults` should contain the results
7. **Close the dialog**

---

### **Step 5: ASRB Review**

1. **Navigate to "Testing Protocols"** page (left sidebar)
2. **Select your AI system** from the dropdown
3. **Complete some protocol steps** (optional):
   - Check off a few protocol steps
   - Upload evidence if desired
4. **Click "Submit for ASRB Review"** button at the bottom
5. **Verify**: Toast notification appears: "System has been submitted for ASRB review"
6. **Navigate to "ASRB Review"** page (left sidebar)
7. **Verify**: Your system appears in "Pending Review" tab
8. **Review the system**:
   - Click "Review Details" button
   - Enter your name in "Reviewer Name" field
   - Add comments in "Review Comments" field
   - Click either "Approve" or "Reject"
9. **Verify**: 
   - Toast notification appears
   - System status updates
   - Check localStorage: `asrbStatus` and `asrbDecision` should be set

---

### **Step 6: Generate Final Report**

1. **Navigate to "Risk Assessment"** page (left sidebar)
2. **Select your AI system** from the dropdown
3. **Scroll down to the "Generate Report" card** (right side)
4. **Click "Generate" button**
5. **Verify**:
   - PDF file downloads automatically
   - File name format: `[ReportTitle]_[Date].pdf`
   - Check localStorage: `reportGeneratedAt` should be set
6. **Open the PDF** and verify it contains:
   - Framework-specific report title
   - System information
   - Risk tier classification
   - Compliance assessment table
   - ASRB review status
   - Residual risk statement
   - Timestamp

---

### **Step 7: Monitoring Dashboard (Optional)**

1. **Navigate to "Monitoring"** page (left sidebar)
2. **Verify**:
   - System Status shows "Online" or "Offline"
   - Last Evaluated shows timestamp from Step 4
   - Alerts count is displayed
3. **Test Re-evaluation**:
   - Click "Trigger Re-evaluation" button
   - Wait for completion
   - Verify: Last Evaluated timestamp updates
4. **Click "Go to Dashboard"** to return to main dashboard

---

## 🔍 Verification Checklist

### LocalStorage Verification

1. **Open DevTools** (F12 or Cmd + Option + I)
2. **Go to Application tab** → **Local Storage** → `http://localhost:5000`
3. **Verify all keys exist**:
   - ✅ `frameworkChoice` - Your selected framework
   - ✅ `projectInfo` - Project details (name, description, agency)
   - ✅ `riskTier` - Risk tier (tier-1, tier-2, tier-3, or tier-4)
   - ✅ `uploadedDocs` - Uploaded documents (if any)
   - ✅ `apiAccessInfo` - API access configuration (if any)
   - ✅ `auditResults` - Audit results from Step 4
   - ✅ `asrbStatus` - ASRB review status
   - ✅ `reportGeneratedAt` - Report generation timestamp

### Framework-Specific Testing

#### Test UN Framework:
1. Select "UN Integrated Framework"
2. Register system with Agency field (e.g., "UNHCR")
3. Use Domain × CCL matrix for risk classification
4. Verify report title: "UNICC AI Safety Case Report"

#### Test EU AI Act:
1. Select "EU AI Act"
2. Register system (no Agency field)
3. Use high-risk domain checkboxes for risk classification
4. Verify report title: "Declaration of Conformity"

#### Test NIST AI RMF:
1. Select "NIST AI RMF"
2. Register system (no Agency field)
3. Use Likelihood × Impact for risk classification
4. Verify report title: "RMF Assessment Summary"

---

## 🐛 Troubleshooting

### Server Won't Start
- **Check if port 5000 is in use**: 
  ```bash
   lsof -i :5000
   ```
- **Kill the process if needed**:
  ```bash
   kill -9 [PID]
   ```
- **Try a different port**: The server should automatically use an available port

### Page Not Loading
- **Check browser console** for errors (F12 → Console tab)
- **Verify server is running** in Terminal
- **Clear browser cache** and reload (Cmd + Shift + R)

### LocalStorage Not Persisting
- **Check browser settings**: Ensure localStorage is enabled
- **Use Chrome or Firefox**: Safari may have stricter localStorage policies
- **Check DevTools**: Application tab → Local Storage

### PDF Not Downloading
- **Check browser download settings**: Ensure downloads are allowed
- **Check browser console** for errors
- **Try a different browser**: Chrome usually works best for PDF downloads

### Components Not Rendering
- **Check browser console** for React errors
- **Verify all dependencies are installed**:
  ```bash
   npm install
   ```
- **Clear node_modules and reinstall**:
  ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

---

## 📊 Expected Results

### Dashboard Metrics
- Total Systems: 1 (after registering)
- Pending Review: 1 (after submitting)
- Tier 3 Systems: 0-1 (depending on risk classification)
- Tier 4 Systems: 0

### Risk Tier Distribution
- Should show your system's tier with correct color coding:
  - Tier 1: Green (#3CB371)
  - Tier 2: Gold (#FFD700)
  - Tier 3: Red (#DC143C)
  - Tier 4: Dark Gray (#2F2F2F)

### Audit Results
- Should show 6 principles (Fairness, Transparency, Accountability, Robustness, Security, Privacy)
- Each with status: ✅ Pass, ⚠️ Review, or ❌ Fail
- Results are randomized but realistic

### PDF Report
- Should be a valid PDF file
- Should contain all required sections
- Should have UN Blue (#0047AB) header
- Should be properly formatted

---

## ✅ Success Criteria

Your testing is successful if:

1. ✅ All 8 steps complete without errors
2. ✅ All localStorage keys are set correctly
3. ✅ Framework-specific features work as expected
4. ✅ PDF report generates and downloads successfully
5. ✅ All UI components render correctly
6. ✅ Data persists after page refresh
7. ✅ Toast notifications appear for all actions
8. ✅ Risk classification logic works for all frameworks

---

## 🎉 Next Steps

Once testing is complete:

1. **Review the generated PDF reports** for each framework
2. **Test different risk tier combinations**
3. **Test with multiple systems**
4. **Verify data persistence** by refreshing the page
5. **Test on different browsers** (Chrome, Safari, Firefox)

---

## 📝 Notes

- **All data is stored in browser localStorage** (no backend required)
- **PDF generation uses jsPDF** (client-side)
- **Mock audit results** are generated randomly but realistically
- **Framework selection** affects all subsequent pages
- **Risk tier** determines required documentation and API access

---

**Happy Testing! 🚀**

If you encounter any issues, check the browser console (F12) for error messages and refer to the troubleshooting section above.







