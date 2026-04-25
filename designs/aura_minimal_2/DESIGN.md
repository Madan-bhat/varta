# Design System Strategy: Atmospheric Clarity

## 1. Overview & Creative North Star
This design system is built upon the Creative North Star of **"The Quiet Dialogue."** In an era of notification fatigue and cluttered interfaces, this system treats digital communication as a premium, editorial experience. It moves away from the "utilitarian grid" and toward a sense of "Atmospheric Clarity."

We achieve this by prioritizing negative space, high-contrast typographic scales, and a philosophy of **Tonal Architecture**. Instead of using lines to box in the user's thoughts, we use subtle shifts in light and depth to create a sanctuary for conversation. The interface should feel like high-end stationery: tactile, intentional, and quiet.

---

## 2. Colors: Tonal Architecture
The palette is a sophisticated blend of cool-toned neutrals and deep, authoritative blues. We avoid "flat" design by utilizing the Material Design surface tiers to create a sense of physical presence.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning or containment. Boundaries must be defined solely through:
- **Background Color Shifts:** A `surface_container_low` message list sitting against a `surface` backdrop.
- **Tonal Transitions:** Using `surface_container_highest` to highlight an active conversation.

### Surface Hierarchy & Nesting
Treat the UI as a series of nested layers. 
- **Base Layer:** `surface` (#f9f9fe)
- **Primary Containers:** `surface_container_low` (#f2f3fa) for sidebars.
- **Active Elements:** `surface_container_lowest` (#ffffff) for the active message bubble or input field to provide a "natural lift."

### The Glass & Gradient Rule
To ensure the app feels bespoke rather than "out-of-the-box," use **Glassmorphism** for floating headers or top-level navigation.
- **Token Application:** Apply `surface_container_lowest` at 80% opacity with a 16px backdrop-blur.
- **Signature Textures:** For primary CTAs, use a linear gradient from `primary` (#426089) to `primary_dim` (#36547d) at a 135-degree angle. This adds "soul" and depth to the action points.

---

## 3. Typography: Editorial Authority
The system pairs **Manrope** (Display/Headline) for architectural strength with **Inter** (Body/Labels) for clinical legibility.

- **Display-LG/MD (Manrope):** Use sparingly for onboarding or empty states to create a "magazine" feel.
- **Headline-SM (Manrope):** Used for contact names in the chat header. It provides a distinct visual break from the message text.
- **Body-MD (Inter):** The workhorse for message bubbles. Set with a generous line-height (1.5) to ensure maximum breathability.
- **Label-SM (Inter):** Reserved for encryption notices and privacy subtext. Use `on_surface_variant` (#5b5f67) to ensure it is legible but visually recedes, prioritizing the conversation.

---

## 4. Elevation & Depth
We eschew traditional drop shadows in favor of **Tonal Layering** and **Ambient Light**.

- **The Layering Principle:** Place a `surface_container_lowest` card on a `surface_container_low` background. This creates a soft, sophisticated lift without the clutter of a shadow.
- **Ambient Shadows:** For floating elements (like a New Message FAB), use a highly diffused shadow: `blur: 24px`, `spread: -4px`, `color: on_surface` at 6% opacity.
- **The "Ghost Border" Fallback:** If a container requires further definition (e.g., in high-sunlight mobile contexts), use a "Ghost Border": the `outline_variant` (#aeb2bb) at **15% opacity**. Never use a 100% opaque border.

---

## 5. Components

### Avatars
- **Style:** Do not use perfect circles. Use the `xl` (1.5rem) roundedness for a "squircle" aesthetic that feels more custom and modern.
- **Border:** A 2px "inner-glow" using `surface_container_lowest` to separate the image from the background.

### Buttons
- **Primary:** `primary` background, `on_primary` text. Shape: `full` (pill). 
- **Secondary:** `secondary_container` background, `on_secondary_container` text. 
- **Interaction:** On hover/tap, shift background to `primary_dim` or `secondary_fixed_dim`.

### Message Bubbles
- **Sender:** `primary_container` (#afcefd) with `on_primary_container` text. Roundedness: `lg` (1rem), but `sm` on the bottom-right corner to create a "tail" effect.
- **Recipient:** `surface_container_highest` (#dfe2ec). No border.
- **Spacing:** Forbid dividers. Use 12px vertical spacing between bubbles from the same sender, and 24px between different senders.

### Encryption & Privacy Notices
- **Style:** Centered `label-sm` text using `tertiary` (#645983) for the icon and `on_surface_variant` for the text. 
- **Context:** These should appear as "ghost elements" in the thread—no background container, just floating text to signify transparency and trust without breaking the flow.

### Input Fields
- **Container:** `surface_container_high` (#e6e8f0).
- **Shape:** `md` (0.75rem).
- **State:** When active, transition the background to `surface_container_lowest` and add a "Ghost Border" of `primary` at 20% opacity.

---

## 6. Do’s and Don’ts

### Do
- **Do** use `surface_container_low` for the background of the entire app to make `surface_container_lowest` elements (like chat bubbles) truly "pop."
- **Do** prioritize asymmetrical layouts in the "Discover" or "Profile" sections to break the "messaging app template" feel.
- **Do** use `tertiary` colors for subtle "new message" indicators or unread counts to provide a sophisticated pop of color.

### Don’t
- **Don't** use dividers or lines to separate list items. Use white space (`1rem` to `1.5rem`) and background color shifts.
- **Don't** use pure black for text. Always use `on_surface` (#2e333a) to maintain the "soft" aesthetic.
- **Don't** use standard "Material Design" blue. Stick strictly to the `primary` (#426089) and `primary_container` (#afcefd) tokens to ensure the "Atmospheric" vibe is maintained.