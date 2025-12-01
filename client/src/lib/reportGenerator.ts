// Report Generation Utility
// Generates framework-specific compliance reports as downloadable PDF documents using jsPDF

import jsPDF from "jspdf";
import type { Framework, RiskTier, SafetyPrinciple } from "@shared/schema";

interface ReportData {
  framework: Framework;
  riskTier: RiskTier;
  principles: SafetyPrinciple[];
  systemName?: string;
  agencyName?: string;
  asrbStatus?: string;
  asrbDecision?: string;
  asrbComments?: string;
  reportGeneratedAt: string;
}

/**
 * Get framework-specific report title
 */
export function getReportTitle(framework: Framework): string {
  switch (framework) {
    case "un-framework":
      return "UNICC AI Safety Case Report";
    case "eu-ai-act":
      return "Declaration of Conformity";
    case "nist-ai-rmf":
      return "RMF Assessment Summary";
    default:
      return "AI Safety Compliance Report";
  }
}

/**
 * Get framework display name
 */
export function getFrameworkName(framework: Framework): string {
  switch (framework) {
    case "un-framework":
      return "UN Integrated Framework";
    case "eu-ai-act":
      return "EU AI Act";
    case "nist-ai-rmf":
      return "NIST AI RMF";
    default:
      return "Unknown Framework";
  }
}

/**
 * Get tier display text
 */
export function getTierDisplayText(riskTier: RiskTier): string {
  switch (riskTier) {
    case "tier-1":
      return "Tier 1 – Low Impact";
    case "tier-2":
      return "Tier 2 – Moderate Impact";
    case "tier-3":
      return "Tier 3 – High Impact";
    case "tier-4":
      return "Tier 4 – Prohibited (Unacceptable Risk)";
    default:
      return "Unknown Tier";
  }
}

/**
 * Get compliance status icon
 */
function getComplianceIcon(status: string): string {
  switch (status) {
    case "pass":
      return "✅";
    case "review":
      return "⚠️";
    case "fail":
      return "❌";
    default:
      return "—";
  }
}

/**
 * Get compliance status text
 */
function getComplianceText(status: string): string {
  switch (status) {
    case "pass":
      return "Pass";
    case "review":
      return "Review";
    case "fail":
      return "Fail";
    default:
      return "Not Assessed";
  }
}

/**
 * Generate HTML report content
 */
function generateReportHTML(data: ReportData): string {
  const reportTitle = getReportTitle(data.framework);
  const frameworkName = getFrameworkName(data.framework);
  const tierText = getTierDisplayText(data.riskTier);
  const generatedDate = new Date(data.reportGeneratedAt).toLocaleString();

  const passCount = data.principles.filter((p) => p.status === "pass").length;
  const reviewCount = data.principles.filter((p) => p.status === "review").length;
  const failCount = data.principles.filter((p) => p.status === "fail").length;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${reportTitle}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: Inter, system-ui, -apple-system, sans-serif;
      line-height: 1.6;
      color: #1a1a1a;
      background: #ffffff;
      padding: 2rem;
      max-width: 900px;
      margin: 0 auto;
    }
    .header {
      border-bottom: 3px solid #0047AB;
      padding-bottom: 1rem;
      margin-bottom: 2rem;
    }
    h1 {
      color: #0047AB;
      font-size: 2rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }
    .meta {
      color: #666;
      font-size: 0.9rem;
      margin-top: 0.5rem;
    }
    .section {
      margin-bottom: 2rem;
    }
    h2 {
      color: #0047AB;
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
      border-bottom: 2px solid #e0e0e0;
      padding-bottom: 0.5rem;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .info-item {
      padding: 0.75rem;
      background: #f5f5f5;
      border-radius: 8px;
    }
    .info-label {
      font-size: 0.85rem;
      color: #666;
      margin-bottom: 0.25rem;
    }
    .info-value {
      font-size: 1rem;
      font-weight: 600;
      color: #1a1a1a;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    th, td {
      padding: 0.75rem;
      text-align: left;
      border-bottom: 1px solid #e0e0e0;
    }
    th {
      background: #f5f5f5;
      font-weight: 600;
      color: #0047AB;
    }
    .status-pass {
      color: #16a34a;
      font-weight: 600;
    }
    .status-review {
      color: #ca8a04;
      font-weight: 600;
    }
    .status-fail {
      color: #dc2626;
      font-weight: 600;
    }
    .summary {
      background: #f5f5f5;
      padding: 1.5rem;
      border-radius: 8px;
      margin-top: 1rem;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .summary-item {
      text-align: center;
      padding: 1rem;
      background: white;
      border-radius: 8px;
    }
    .summary-value {
      font-size: 2rem;
      font-weight: 600;
      margin-bottom: 0.25rem;
    }
    .summary-label {
      font-size: 0.85rem;
      color: #666;
    }
    .footer {
      margin-top: 3rem;
      padding-top: 1rem;
      border-top: 2px solid #e0e0e0;
      color: #666;
      font-size: 0.85rem;
      text-align: center;
    }
    @media print {
      body {
        padding: 1rem;
      }
      .no-print {
        display: none;
      }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${reportTitle}</h1>
    <div class="meta">
      Generated: ${generatedDate}<br>
      Framework: ${frameworkName}
    </div>
  </div>

  <div class="section">
    <h2>System Information</h2>
    <div class="info-grid">
      ${data.systemName ? `<div class="info-item">
        <div class="info-label">System Name</div>
        <div class="info-value">${data.systemName}</div>
      </div>` : ''}
      ${data.agencyName ? `<div class="info-item">
        <div class="info-label">Agency</div>
        <div class="info-value">${data.agencyName}</div>
      </div>` : ''}
      <div class="info-item">
        <div class="info-label">Risk Tier</div>
        <div class="info-value">${tierText}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Framework</div>
        <div class="info-value">${frameworkName}</div>
      </div>
    </div>
  </div>

  <div class="section">
    <h2>Compliance Assessment</h2>
    <div class="summary">
      <div class="summary-grid">
        <div class="summary-item">
          <div class="summary-value status-pass">${passCount}</div>
          <div class="summary-label">Pass</div>
        </div>
        <div class="summary-item">
          <div class="summary-value status-review">${reviewCount}</div>
          <div class="summary-label">Review</div>
        </div>
        <div class="summary-item">
          <div class="summary-value status-fail">${failCount}</div>
          <div class="summary-label">Fail</div>
        </div>
      </div>
    </div>
    <table>
      <thead>
        <tr>
          <th>Code</th>
          <th>Principle</th>
          <th>Description</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${data.principles
          .map(
            (p) => `
        <tr>
          <td><code>${p.code}</code></td>
          <td><strong>${p.name}</strong></td>
          <td>${p.description}</td>
          <td class="status-${p.status}">${getComplianceIcon(p.status)} ${getComplianceText(p.status)}</td>
        </tr>`
          )
          .join("")}
      </tbody>
    </table>
  </div>

  ${data.asrbStatus || data.asrbDecision ? `
  <div class="section">
    <h2>ASRB Review</h2>
    <div class="info-grid">
      ${data.asrbStatus ? `<div class="info-item">
        <div class="info-label">Status</div>
        <div class="info-value">${data.asrbStatus}</div>
      </div>` : ''}
      ${data.asrbDecision ? `<div class="info-item">
        <div class="info-label">Decision</div>
        <div class="info-value">${data.asrbDecision}</div>
      </div>` : ''}
    </div>
    ${data.asrbComments ? `<div style="margin-top: 1rem; padding: 1rem; background: #f5f5f5; border-radius: 8px;">
      <div class="info-label">Review Comments</div>
      <div style="margin-top: 0.5rem;">${data.asrbComments}</div>
    </div>` : ''}
  </div>
  ` : ''}

  <div class="section">
    <h2>Residual Risk Statement</h2>
    <div style="padding: 1rem; background: #f5f5f5; border-radius: 8px; border-left: 4px solid #0047AB;">
      <p style="margin-bottom: 0.5rem;">
        Based on the ${frameworkName} assessment, this AI system has been classified as <strong>${tierText}</strong>.
      </p>
      <p>
        ${data.riskTier === "tier-4"
          ? "This system presents unacceptable risk and is PROHIBITED from development or deployment."
          : data.riskTier === "tier-3"
          ? "This system requires Core Safety Benchmark testing plus Adversarial Resilience Testing and full ASRB approval before deployment."
          : data.riskTier === "tier-2"
          ? "This system requires Core Safety Benchmark testing and ASRB review before deployment."
          : "This system requires minimal oversight with basic documentation and periodic review."}
      </p>
    </div>
  </div>

  <div class="footer">
    <p>This report was generated by the UN AI Safety Testing Framework Demo</p>
    <p>Generated on ${generatedDate}</p>
  </div>
</body>
</html>`;
}

/**
 * Generate and download PDF report using jsPDF
 */
export function generateReport(data: ReportData): void {
  const reportTitle = getReportTitle(data.framework);
  const frameworkName = getFrameworkName(data.framework);
  const tierText = getTierDisplayText(data.riskTier);
  const generatedDate = new Date(data.reportGeneratedAt).toLocaleString();

  const passCount = data.principles.filter((p) => p.status === "pass").length;
  const reviewCount = data.principles.filter((p) => p.status === "review").length;
  const failCount = data.principles.filter((p) => p.status === "fail").length;

  // Create new PDF document
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  let yPos = margin;

  // Helper function to add new page if needed
  const checkPageBreak = (requiredSpace: number) => {
    if (yPos + requiredSpace > pageHeight - margin) {
      doc.addPage();
      yPos = margin;
    }
  };

  // Helper function to get compliance icon
  const getComplianceIcon = (status: string): string => {
    switch (status) {
      case "pass": return "✅";
      case "review": return "⚠️";
      case "fail": return "❌";
      default: return "—";
    }
  };

  // Helper function to get compliance text
  const getComplianceText = (status: string): string => {
    switch (status) {
      case "pass": return "Pass";
      case "review": return "Review";
      case "fail": return "Fail";
      default: return "Not Assessed";
    }
  };

  // Header
  doc.setFillColor(0, 71, 171); // UN Blue #0047AB
  doc.rect(0, 0, pageWidth, 30, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text(reportTitle, margin, 20);
  
  yPos = 40;
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated: ${generatedDate}`, margin, yPos);
  yPos += 6;
  doc.text(`Framework: ${frameworkName}`, margin, yPos);
  yPos += 15;

  // System Information
  checkPageBreak(30);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 71, 171);
  doc.text("System Information", margin, yPos);
  yPos += 10;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);

  if (data.systemName) {
    doc.setFont("helvetica", "bold");
    doc.text("System Name:", margin, yPos);
    doc.setFont("helvetica", "normal");
    doc.text(data.systemName, margin + 40, yPos);
    yPos += 7;
  }
  if (data.agencyName) {
    doc.setFont("helvetica", "bold");
    doc.text("Agency:", margin, yPos);
    doc.setFont("helvetica", "normal");
    doc.text(data.agencyName, margin + 40, yPos);
    yPos += 7;
  }
  doc.setFont("helvetica", "bold");
  doc.text("Risk Tier:", margin, yPos);
  doc.setFont("helvetica", "normal");
  doc.text(tierText, margin + 40, yPos);
  yPos += 7;
  doc.setFont("helvetica", "bold");
  doc.text("Framework:", margin, yPos);
  doc.setFont("helvetica", "normal");
  doc.text(frameworkName, margin + 40, yPos);
  yPos += 15;

  // Compliance Summary
  checkPageBreak(30);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 71, 171);
  doc.text("Compliance Assessment", margin, yPos);
  yPos += 10;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  doc.text(`Pass: ${passCount}`, margin, yPos);
  doc.text(`Review: ${reviewCount}`, margin + 50, yPos);
  doc.text(`Fail: ${failCount}`, margin + 100, yPos);
  yPos += 15;

  // Compliance Table
  checkPageBreak(20);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Compliance Details", margin, yPos);
  yPos += 8;
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");

  // Table headers
  doc.setFillColor(245, 245, 245);
  doc.rect(margin, yPos - 5, pageWidth - 2 * margin, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.text("Code", margin + 2, yPos);
  doc.text("Principle", margin + 25, yPos);
  doc.text("Status", pageWidth - margin - 30, yPos);
  yPos += 10;

  // Table rows
  data.principles.forEach((principle) => {
    checkPageBreak(15);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(principle.code, margin + 2, yPos);
    
    // Wrap long principle names
    const principleLines = doc.splitTextToSize(principle.name, 80);
    doc.text(principleLines[0], margin + 25, yPos);
    
    const statusText = `${getComplianceIcon(principle.status)} ${getComplianceText(principle.status)}`;
    doc.text(statusText, pageWidth - margin - 30, yPos);
    
    yPos += 8;
    if (principleLines.length > 1) {
      yPos += 4;
    }
  });

  yPos += 10;

  // ASRB Review Section
  if (data.asrbStatus || data.asrbDecision) {
    checkPageBreak(30);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 71, 171);
    doc.text("ASRB Review", margin, yPos);
    yPos += 10;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    
    if (data.asrbStatus) {
      doc.setFont("helvetica", "bold");
      doc.text("Status:", margin, yPos);
      doc.setFont("helvetica", "normal");
      doc.text(data.asrbStatus, margin + 30, yPos);
      yPos += 7;
    }
    if (data.asrbDecision) {
      doc.setFont("helvetica", "bold");
      doc.text("Decision:", margin, yPos);
      doc.setFont("helvetica", "normal");
      doc.text(data.asrbDecision, margin + 30, yPos);
      yPos += 7;
    }
    if (data.asrbComments) {
      yPos += 3;
      const commentLines = doc.splitTextToSize(data.asrbComments, pageWidth - 2 * margin);
      doc.text("Comments:", margin, yPos);
      yPos += 5;
      doc.text(commentLines, margin, yPos);
      yPos += commentLines.length * 5 + 5;
    }
    yPos += 10;
  }

  // Residual Risk Statement
  checkPageBreak(40);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 71, 171);
  doc.text("Residual Risk Statement", margin, yPos);
  yPos += 10;
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);

  const riskStatement = data.riskTier === "tier-4"
    ? "This system presents unacceptable risk and is PROHIBITED from development or deployment."
    : data.riskTier === "tier-3"
    ? "This system requires Core Safety Benchmark testing plus Adversarial Resilience Testing and full ASRB approval before deployment."
    : data.riskTier === "tier-2"
    ? "This system requires Core Safety Benchmark testing and ASRB review before deployment."
    : "This system requires minimal oversight with basic documentation and periodic review.";

  const statementText = `Based on the ${frameworkName} assessment, this AI system has been classified as ${tierText}. ${riskStatement}`;
  const statementLines = doc.splitTextToSize(statementText, pageWidth - 2 * margin);
  doc.text(statementLines, margin, yPos);
  yPos += statementLines.length * 5 + 15;

  // Footer
  checkPageBreak(20);
  doc.setDrawColor(224, 224, 224);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 8;
  doc.setFontSize(8);
  doc.setTextColor(102, 102, 102);
  doc.text("This report was generated by the UN AI Safety Testing Framework Demo", pageWidth / 2, yPos, { align: "center" });
  yPos += 5;
  doc.text(`Generated on ${generatedDate}`, pageWidth / 2, yPos, { align: "center" });

  // Save PDF
  const fileName = `${reportTitle.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`;
  doc.save(fileName);

  // Save report generation timestamp to localStorage
  localStorage.setItem("reportGeneratedAt", new Date().toISOString());
}

