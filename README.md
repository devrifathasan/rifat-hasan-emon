# Rifat Hasan Emon — Creative Content Team Lead Portfolio

A premium, cinematic personal portfolio website crafted for **Rifat Hasan Emon** — Creative Content Team Lead. Built with **React**, **Vite**, **Tailwind CSS**, and modern UI/UX design principles.

---

## 🎨 Visual Direction & Aesthetics

- **Theme**: Luxury Cinematic Dark UI
- **Color Palette**:
  - Deep Black: `#080808`
  - Dark Burgundy: `#25070F`
  - Neon Red: `#FF1744`
  - Magenta: `#D500F9`
  - Soft White: `#F5F5F5`
- **Typography**:
  - **Syne / Cabinet Grotesk**: Bold, modern editorial headings
  - **Plus Jakarta Sans**: High-legibility contemporary sans for body
  - **Cinzel**: Cinematic luxury serif for quotes and taglines
- **Lighting & Atmosphere**: Soft radial neon glow, glassmorphism cards, and sleek micro-interactions.

---

## 🚀 Key Sections Included

1. **Header / Navbar (Executive Redesign)**:
   - Minimal monogram logo (`RH`) with verified red status indicator dot.
   - Compact dual-line branding: **Rifat Hasan Emon** | `CREATIVE CONTENT TEAM LEAD • PROGOZONE`.
   - 6 focused navigation items: *About*, *Experience*, *Leadership*, *Skills*, *Projects*, *Contact*.
   - Right-side CTA button: `LET'S CONNECT ↗` with thin red border and subtle hover tint.
   - Mobile-responsive slide-down menu with auto-closing on selection.

2. **Hero Section (Executive Redesign)**:
   - Balanced two-column layout with generous spacing and cinematic ambient lighting.
   - Designation badge: `CREATIVE CONTENT TEAM LEAD • PROGOZONE`.
   - Structured typography: `RIFAT` / `HASAN` + subtle red-magenta gradient on `EMON`.
   - Professional tagline: *"Leading Creative Minds. Building Digital Impact."*
   - Official introduction highlighting leadership at **Progozone**.
   - Three balanced action buttons:
     1. `View My Work →` (smooth scrolls to `#projects`)
     2. `Chat on WhatsApp` (direct to `https://wa.me/8801870203654` in new tab)
     3. `Let's Connect ↗` (smooth scrolls to `#contact`)
   - Prominent cinematic portrait in an executive glass frame with current role verification indicator.

3. **About Me**:
   - Official introduction and creative philosophy.
   - Core pillars: Strategic Storytelling, Organized Workflows, Creative Leadership, Digital Growth.
   - Visual showcase banner with core mission tagline: *"Turning Creative Ideas Into Digital Impact."*

4. **Professional Experience (Verified Current Role)**:
   - **Company**: **Progozone**
   - **Position**: **Creative Content Team Lead**
   - **Employment Status**: Current Role
   - Six core responsibilities:
     - Leading and coordinating the content creation team.
     - Developing content strategies and creative plans.
     - Assigning tasks and managing production workflows.
     - Reviewing content quality and maintaining brand consistency.
     - Coordinating graphic design and video content production.
     - Monitoring team performance and content delivery.

5. **Leadership & Responsibilities (8 Core Cards)**:
   - Team Leadership & Management
   - Content Strategy & Planning
   - Creative Direction
   - Workflow & Task Management
   - Content Quality Control
   - Social Media Growth Strategy
   - Campaign Planning
   - Performance Monitoring

5. **My Skills (8 Professional Skills with Animated Progress)**:
   - Content Strategy (95%)
   - Team Management (92%)
   - Creative Direction (90%)
   - Social Media Management (94%)
   - Graphic Design (88%)
   - Video Content Planning (92%)
   - Brand Communication (89%)
   - Project Coordination (94%)

6. **My Workflow (The 6-Step Creative Production Pipeline)**:
   - `01` Research & Brainstorming
   - `02` Content Planning
   - `03` Task Distribution
   - `04` Creative Production
   - `05` Quality Review
   - `06` Publishing & Performance Analysis

7. **My Projects**:
   - Filterable tabs: *All Projects*, *Social Media Content*, *Graphic Design*, *Video Content*, *Creative Campaigns*.
   - Modern cards with image placeholders and role badges.
   - Interactive Project Detail Modal with Challenge, Strategic Solution, and Deliverables breakdown.

8. **Team Leadership Section**:
   - Dedicated breakdown of how Rifat coordinates creators, manages sprint schedules, conducts multi-stage creative reviews, and ensures brand consistency.
   - Interactive tab navigation highlighting real production workflows.

9. **Contact Section**:
   - Direct channel placeholders with one-click copy (Email, WhatsApp).
   - Social network placeholders (LinkedIn, Instagram, Facebook).
   - Validated interactive contact form with real-time feedback and success confirmation modal.

10. **Footer**:
    - Brand identity, mission quote, quick links, copyright, and scroll-to-top button.

---

## 🛠️ How to Edit Your Information

All personal data, bios, skills, projects, and contact channels are centralized in a single file:

```
src/data/portfolioData.js
```

### To update your contact links:
Open `src/data/portfolioData.js` and modify the `contact` object:
```javascript
contact: {
  email: "your-real-email@domain.com",
  whatsapp: "+8801870203654",
  whatsappLink: "https://wa.me/8801870203654",
  socials: {
    linkedin: { ... },
    instagram: { ... },
    facebook: { ... },
  }
}
```

### To add or change projects:
Edit the `projects` array in `src/data/portfolioData.js`. Simply replace the image URL, title, description, and deliverables.

### To swap your portrait:
Place your new photo in `public/assets/` and update `portraitImage` in `src/data/portfolioData.js`.

---

## 💻 Running Locally

### Development Server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build:
```bash
npm run build
```

### Preview Production Build:
```bash
npm run preview
```
