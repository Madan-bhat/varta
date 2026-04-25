# Design System Document: The Editorial Messenger

## 1. Overview & Creative North Star: "The Quiet Dialogue"
This design system rejects the cluttered, utility-first aesthetic of traditional chat apps in favor of **"The Quiet Dialogue."** Our North Star is an editorial-inspired digital environment where white space is as functional as the text itself. 

By utilizing intentional asymmetry—such as staggered message alignments and varied container widths—we break the "grid-lock" of standard messaging. We prioritize high-contrast typography scales and tonal depth over structural lines, creating an experience that feels less like a database and more like a premium publication. This is a system built for clarity, focus, and professional intimacy.

---

## 2. Colors & Surface Architecture
The palette is rooted in a sophisticated interplay between deep, intellectual indigos and soft, architectural neutrals.

### The "No-Line" Rule
**Strict Mandate:** 1px solid borders are prohibited for sectioning or containment. 
Boundaries must be defined through background color shifts. To separate a sidebar from a chat thread, transition from `surface` (#f7f9fb) to `surface-container-low` (#f0f4f7). The eye should perceive change through tonal weight, not artificial wireframes.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper.
*   **Base Layer:** `surface` (#f7f9fb) for the main application backdrop.
*   **Content Areas:** `surface-container` (#eaeff2) for list backgrounds.
*   **Elevated Elements:** `surface-container-lowest` (#ffffff) for active message bubbles or cards, providing a soft "lift" against the darker base.
*   **Depth Play:** Use `surface-container-highest` (#dce4e8) only for the most recessed elements, such as search bars or inactive input wells.

### The "Glass & Gradient" Rule
To elevate the experience, use Glassmorphism for floating navigation bars or contextual menus. Apply `surface-container-lowest` (#ffffff) at 80% opacity with a `20px` backdrop blur.
*   **Signature CTAs:** Main actions (like "Send" or "New Message") should utilize a subtle linear gradient from `primary` (#4e45e4) to `primary-container` (#6760fd) at a 135-degree angle. This adds a sense of "soul" and dimension that flat hex codes lack.

---

## 3. Typography
We utilize a dual-typeface strategy to balance modern authority with high-speed legibility.

*   **Display & Headlines (Manrope):** Chosen for its geometric precision. Use `display-md` (2.75rem) for main headers with tight letter-spacing (-0.02em) to create an editorial, high-fashion look.
*   **Body & Labels (Inter):** The workhorse of the system. `body-md` (0.875rem) is the standard for message text, providing exceptional clarity even in dense threads.
*   **Typographic Hierarchy:** 
    *   **User Names:** `title-sm` (Inter, Bold) in `on-surface`.
    *   **Timestamps:** `label-sm` (Inter, Medium) in `on-surface-variant` to recede visually.
    *   **Empty States:** Use `headline-sm` (Manrope) in `tertiary` (#755478) to create a soft, inviting atmosphere.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are a last resort. We achieve depth through the **Layering Principle.**

*   **The Stack:** Place a `surface-container-lowest` card on top of a `surface-container-low` section. The contrast between #ffffff and #f0f4f7 creates a natural, soft-edged separation.
*   **Ambient Shadows:** For floating modals, use a "Tinted Ambient" shadow. 
    *   *Shadow Color:* `on-surface` (#2c3437) at 6% opacity.
    *   *Blur:* 40px. 
    *   *Y-Offset:* 12px.
*   **The "Ghost Border" Fallback:** If a border is required for high-accessibility modes, use `outline-variant` (#acb3b7) at **15% opacity**. Never use 100% opacity for structural lines.

---

## 5. Components

### Message Bubbles (The Core Primitive)
*   **Sent (User):** Gradient of `primary` to `primary-container`. Text: `on-primary`. Corner Radius: `xl` (1.5rem), with the bottom-right corner reduced to `sm` (0.25rem) to indicate direction.
*   **Received:** `surface-container-high`. Text: `on-surface`. Corner Radius: `xl`, with the bottom-left corner reduced to `sm`.
*   **Note:** No dividers between messages. Use an `8px` gap for bubbles in a cluster and a `24px` gap between different speakers.

### Buttons
*   **Primary:** Full pill-shape (`rounded-full`). Gradient fill. `on-primary` text.
*   **Secondary:** `secondary-container` fill with `on-secondary-container` text. No border.
*   **Tertiary:** Ghost style. `on-surface` text with no background. Use `surface-variant` for the hover state.

### Input Fields
*   **Composition Area:** Use `surface-container-lowest` (#ffffff). Avoid a boxed-in look; the input should feel like a floating dock at the bottom of the screen.
*   **Focus State:** No thick border. Use a 2px outer glow (Soft Shadow) in `primary` at 20% opacity.

### Chips & Filters
*   **Filter Chips:** `surface-container-low`. When selected, transition to `primary` with `on-primary` text. Use `rounded-md` (0.75rem) for a modern, slightly squared feel.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace Asymmetry:** Use varying widths for message bubbles to mimic the natural rhythm of speech.
*   **Prioritize Type Density:** Ensure the `on-surface` text has enough breathing room (`line-height: 1.5`) to maintain an editorial feel.
*   **Use Subtle Empty States:** If a chat is empty, use `surface-dim` to render a minimalist graphic and a `tertiary` toned headline.

### Don't:
*   **Don't Use Dividers:** Never use 1px lines to separate chat items. Use vertical spacing (`16px`–`24px`) or background tonal shifts.
*   **Don't Use Pure Black:** Even for text, use `on-surface` (#2c3437) to keep the palette soft and professional.
*   **Don't Crowd the Edge:** Always maintain a minimum of `24px` padding (Gutter) from the screen edge to ensure a premium, "breathable" layout.