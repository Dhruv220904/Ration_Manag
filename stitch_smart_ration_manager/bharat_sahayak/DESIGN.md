# Design System Specification: The Ethical Architect

## 1. Overview & Creative North Star
This design system rejects the cluttered, line-heavy aesthetic typical of legacy government portals. Instead, it adopts **"The Ethical Architect"** as its Creative North Star. This philosophy treats digital administration as a high-end service—combining the authoritative weight of a sovereign institution with the fluid, frictionless precision of modern fintech.

The system breaks the "template" look by utilizing **intentional asymmetry** and **tonal depth**. We prioritize breathing room (white space) to reduce cognitive load for users managing essential resources, using high-contrast typography scales to ensure that critical data—like grain stock or beneficiary counts—is impossible to miss.

---

## 2. Colors & Surface Philosophy
The palette is rooted in deep professional blues and clean, sterile whites, punctuated by purposeful status colors that convey urgency without causing panic.

### The "No-Line" Rule
To achieve a premium, editorial feel, **designers are prohibited from using 1px solid borders for sectioning.** Boundaries must be defined through:
- **Tonal Shifts:** Placing a `surface-container-low` card against a `surface` background.
- **Negative Space:** Using the spacing scale to create distinct visual groupings.

### Surface Hierarchy & Nesting
Treat the UI as a series of layered physical sheets.
- **Level 0 (Base):** `surface` (#f8f9fa)
- **Level 1 (Sectioning):** `surface-container-low` (#f3f4f5)
- **Level 2 (Interactive Elements):** `surface-container-lowest` (#ffffff)
- **Level 3 (Pop-overs/Modals):** `surface-container-highest` (#e1e3e4)

### The Glass & Gradient Rule
To prevent the UI from feeling "flat" or "cheap," use **Glassmorphism** for floating headers or navigation bars. Use a semi-transparent `surface` color with a `backdrop-filter: blur(20px)`. 
For Primary CTAs, employ a **Signature Texture**: a subtle linear gradient from `primary` (#003d9b) to `primary_container` (#0052cc) at a 135-degree angle. This adds "visual soul" and indicates premium interactivity.

---

## 3. Typography
We utilize a dual-font strategy to balance editorial authority with functional clarity.

*   **Inter (Display, Headline, Title, Body):** Chosen for its neutral, highly legible grit. 
    *   *Editorial Note:* Use `display-lg` (3.5rem) for hero numbers (e.g., total wheat distributed) to create a "Dashboard-as-Data-Art" feel.
*   **Public Sans (Labels):** Used exclusively for `label-md` and `label-sm`. Its slightly more rhythmic spacing makes it perfect for technical metadata and form field descriptors.

**Hierarchy Strategy:** 
- Use `title-lg` for card headers to establish immediate context.
- Use `body-md` for general instructions.
- Always maintain a minimum 1.5x line-height for body text to ensure accessibility for all age groups.

---

## 4. Elevation & Depth
Hierarchy is achieved through **Tonal Layering** rather than structural lines.

- **The Layering Principle:** A card (Rice Stock) should be `surface-container-lowest` (#ffffff) sitting on a dashboard background of `surface-container-low` (#f3f4f5). This creates a "soft lift" that feels organic.
- **Ambient Shadows:** For floating elements like Action Buttons or Modals, use extra-diffused shadows. 
    *   *Specs:* `box-shadow: 0 12px 32px -4px rgba(25, 28, 29, 0.08);` 
    *   The shadow is never pure black; it is a tinted version of `on-surface`.
- **The "Ghost Border" Fallback:** If a border is required for accessibility (e.g., in high-contrast modes), use `outline-variant` (#c3c6d6) at **15% opacity**. 

---

## 5. Components

### Buttons
- **Primary:** Gradient fill (`primary` to `primary_container`), `on-primary` text. Radius: `md` (0.75rem).
- **Secondary:** `surface-container-high` background with `primary` text. No border.
- **Tertiary:** Transparent background with `primary` text and a subtle 2px bottom-indicator on hover.

### Input Fields
- **Styling:** Forgo the "boxed" look. Use a `surface-container-highest` background with a `md` (0.75rem) corner radius. 
- **States:** On focus, transition the background to `surface-container-lowest` and apply a 2px `surface_tint` outer glow.

### Cards & Lists (The Ration Grid)
- **Rule:** **Strictly forbid divider lines.** 
- Separate list items (e.g., list of beneficiaries) using alternating background tones (`surface` vs `surface-container-low`) or consistent 16px vertical spacing.
- **Icons:** Use representational icons for Wheat, Rice, and Sugar. These should be housed in a `secondary_container` circular background to signify "Sufficient" or "Healthy" status.

### Status Chips
- **Success (Sufficient Stock):** `secondary_container` background with `on_secondary_container` text.
- **Warning (Low Stock):** `tertiary_container` (Terracotta) background with `on_tertiary_container` text.
- **Alert (Critical):** `error_container` background with `on_error_container` text.

---

## 6. Do’s and Don’ts

### Do
- **Do** use `display-lg` for large-scale data visualization.
- **Do** utilize the full `xl` (1.5rem) corner radius for large dashboard containers to create a friendly, modern feel.
- **Do** ensure all touch targets (buttons, chips) are at least 48px in height for field-level usability.

### Don't
- **Don't use 100% black (#000000).** Always use `on-surface` (#191c1d) for text to maintain a high-end tonal balance.
- **Don't use 1px dividers.** If elements need separation, increase the margin or shift the background tone.
- **Don't crowd the interface.** If a screen feels full, use a "surface-nesting" technique to group elements and hide secondary actions behind a "More" trigger.

---

## 7. Spacing Scale
The spacing system is strictly divisible by 4.
- **Compact:** 0.5rem (8px)
- **Default:** 1rem (16px)
- **Breathable:** 2rem (32px)
- **Editorial Sectioning:** 4rem (64px)