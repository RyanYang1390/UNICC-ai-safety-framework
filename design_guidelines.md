# UN AI Safety Testing Framework - Design Guidelines

## Design Approach

**System Selection**: Material Design with enterprise formality, adapted for government/international organization context. This is a compliance-focused, document-centric application requiring structured workflows, data visualization, and authoritative presentation.

**Key References**: Draw inspiration from enterprise platforms like Salesforce, ServiceNow, and government portals (USA.gov, GOV.UK) for their professional, trustworthy aesthetic and clear information hierarchy.

---

## Typography

### Font Families
- **Primary**: Inter or Roboto (clean, professional, excellent readability for dense information)
- **Headings**: Same as primary (consistency over decoration)
- **Monospace**: JetBrains Mono or Roboto Mono (for system IDs, technical data)

### Hierarchy
- **Page Headers**: text-3xl to text-4xl, font-semibold
- **Section Titles**: text-xl to text-2xl, font-semibold
- **Card/Component Headers**: text-lg, font-medium
- **Body Text**: text-base
- **Labels/Metadata**: text-sm, font-medium
- **Captions/Helpers**: text-xs or text-sm with reduced opacity

---

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 4, 6, 8, 12, 16** for consistency
- Tight spacing: p-2, gap-2 (compact tables, dense data)
- Standard spacing: p-4, gap-4, m-6 (cards, forms)
- Section spacing: p-8, py-12, gap-8 (major page sections)
- Page margins: p-6 to p-12 based on viewport

### Grid & Structure
- **Main Layout**: Persistent left sidebar (w-64) + main content area
- **Content Width**: max-w-7xl for dashboards, max-w-4xl for forms/documents
- **Multi-column**: 2-3 column grids for dashboard cards, single column for forms and workflows
- **Tables**: Full-width within containers with horizontal scroll on mobile

---

## Component Library

### Navigation
- **Primary Sidebar**: Persistent left navigation with collapsible sections, icon + label format
- **Top Bar**: Breadcrumb navigation, user profile, global search, notifications
- **Tabs**: For switching between related views (System Details → Risk Assessment → Test Results)

### Data Display
- **Cards**: Elevated cards (shadow-md) with clear headers, status badges, metadata rows
- **Tables**: Striped rows, sticky headers, sortable columns, row actions menu
- **Status Badges**: Rounded-full pills with icon + text (Approved, Pending Review, High Risk, etc.)
- **Metrics Dashboard**: Large number displays with trend indicators and sparklines
- **Timeline**: Vertical timeline for audit trails and approval workflows

### Forms & Input
- **Form Layout**: Single-column with clear section divisions, grouped related fields
- **Input Fields**: Consistent height (h-10 to h-12), clear labels above inputs, helper text below
- **Multi-step Forms**: Progress indicator at top, navigation between steps, save draft capability
- **File Upload**: Drag-and-drop zones with file preview and validation feedback
- **Rich Text**: Markdown editor for documentation fields

### Workflows & Actions
- **Approval Flows**: Visual workflow diagram showing current stage, completed steps, pending actions
- **Action Buttons**: Primary actions (solid), secondary (outline), destructive (reserved for delete/reject)
- **Bulk Actions**: Checkbox selection in tables with floating action bar

### Overlays
- **Modals**: Used for confirmations, quick edits, focused tasks (max-w-2xl to max-w-4xl)
- **Slide-overs**: Right-side panel for detailed views without losing context (system details, comments)
- **Alerts**: Top-of-page notifications for system messages (success, warning, error states)

---

## Page-Specific Layouts

### Dashboard (Home)
- Summary metrics in 3-4 column grid at top
- Active systems table with filters
- Recent activity timeline
- Pending approvals section for ASRB members

### AI System Registration
- Multi-step form (5-7 steps): Basic Info → Risk Classification → Technical Details → Stakeholders → Documentation
- Progress indicator, save draft, clear validation messaging

### Risk Assessment Interface
- Left: Assessment questionnaire with collapsible sections
- Right: Real-time risk score calculation and classification result
- Bottom: Supporting documentation upload

### Testing Protocols
- Step-by-step checklist interface
- Upload test results and evidence per protocol item
- Status tracking (Not Started, In Progress, Completed, Failed)

### ASRB Review Dashboard
- Filter by status, risk level, agency
- Detailed system cards with expand-to-review functionality
- Approval/rejection workflow with comment threads

### Reports & Compliance View
- Filterable system inventory
- Export capabilities (PDF, CSV)
- Visual compliance matrix (systems × requirements)

---

## Images

This is an enterprise application - **no hero images**. Use functional imagery only:

- **Placeholder Icons**: For AI system types (NLP, Computer Vision, etc.) - use icon library
- **Document Previews**: Thumbnails for uploaded compliance documents
- **Charts/Graphs**: Data visualizations (risk distribution, compliance trends)
- **User Avatars**: Small circular avatars in comment threads and approval workflows
- **Diagrams**: Workflow visualizations rendered programmatically or as SVG

---

## Animations

Minimal, professional transitions only:
- Smooth page transitions (fade)
- Accordion expand/collapse
- Modal/slide-over entry (slide + fade)
- Hover states on interactive elements (subtle scale or background change)

**Avoid**: Elaborate scroll effects, attention-seeking animations, playful micro-interactions