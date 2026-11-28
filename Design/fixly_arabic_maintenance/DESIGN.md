---
name: Fixly Arabic Maintenance
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#9d4300'
  on-secondary: '#ffffff'
  secondary-container: '#fd761a'
  on-secondary-container: '#5c2400'
  tertiary: '#4d556b'
  on-tertiary: '#ffffff'
  tertiary-container: '#656d84'
  on-tertiary-container: '#eef0ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb690'
  on-secondary-fixed: '#341100'
  on-secondary-fixed-variant: '#783200'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-xl:
    fontFamily: Cairo
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: '0'
  headline-xl-mobile:
    fontFamily: Cairo
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 38px
    letterSpacing: '0'
  headline-lg:
    fontFamily: Cairo
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: '0'
  headline-lg-mobile:
    fontFamily: Cairo
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: '0'
  headline-md:
    fontFamily: Cairo
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: '0'
  headline-sm:
    fontFamily: Cairo
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: '0'
  title-md:
    fontFamily: Cairo
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: '0'
  body-lg:
    fontFamily: Cairo
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: '0'
  body-md:
    fontFamily: Cairo
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: '0'
  body-sm:
    fontFamily: Cairo
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: '0'
  label-lg:
    fontFamily: Cairo
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: '0'
  label-md:
    fontFamily: Cairo
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: '0'
  label-sm:
    fontFamily: Cairo
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: '0'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system delivers an on-demand home maintenance web application engineered specifically for Arabic-speaking markets with native Right-to-Left (RTL) ergonomics. The brand identity conveys reliability, speed, professional craftsmanship, and domestic security. Home repair can be stressful; the interface counters this friction through absolute visual clarity, structured layouts, and transparent pricing structures.

The visual direction combines **Modern Corporate Clarity** with **Crisp Utility**:
- **Purity and Precision:** Generous white space, calibrated slate borders, and purposeful contrast eliminate cognitive overload.
- **RTL-Native Ergonomics:** Visual flow originates from the top-right reading anchor, guiding the eye logically through breadcrumbs, service ratings, step-by-step progress bars, and localized numeric data.
- **Action-Oriented Energy:** Trust-inducing technical cobalt blue commands primary flows, while energetic warm amber-orange highlights active bookings, emergency repairs, and discount tags.

## Colors

The palette establishes an immediate sense of operational hygiene, trust, and responsive service.

### Primary Colorway (#2563EB)
- **Primary Base (`#2563EB`):** Used for primary CTAs, active tab indicators, selected radio states, verified badges, and primary iconography.
- **Primary Hover (`#1D4ED8`):** Deep cobalt for hover and press states on interactive primary elements.
- **Primary Subtle (`#EFF6FF`):** Tinted slate-blue background for selected service categories and active state highlights.

### Accent Colorway (#F97316)
- **Accent Primary (`#F97316`):** Vibrant utility orange reserved for urgency cues, price tags, special discount pills, urgent service dispatch, and star ratings.
- **Accent Soft (`#FFEDD5`):** Light peach container for badge chips, promo containers, and secondary action highlights.
- **Accent Hover (`#EA580C`):** Darker amber state for accented interactive buttons.

### Neutrals and Surfaces
- **Canvas Base (`#FFFFFF`):** High-clarity primary page background.
- **Surface Muted (`#F8FAFC`):** Slate-50 background for secondary containers, filter bars, card headers, and input backgrounds.
- **Border Subtle (`#E2E8F0`):** Hairline structural dividing lines for cards, inputs, and tab separators.
- **Text Main (`#0F172A`):** Deep slate-900 ensuring crisp legibility for Arabic typography.
- **Text Muted (`#64748B`):** Neutral slate-500 for descriptive metadata, timestamps, and placeholder text.

## Typography

The design system employs **Cairo** across all display, body, and UI label tiers. Cairo is a modern geometric Arabic grotesque featuring generous counters, open apertures, and balanced vertical ascenders and descenders that ensure exceptional legibility at both micro-label scales and bold promotional sizes.

### Typography Guidelines
- **RTL Metrics:** Avoid artificial letter-spacing (kerning) as it breaks Arabic cursive ligatures; letter-spacing is consistently fixed to `0`.
- **Line Heights:** Arabic text requires approximately 20–30% more vertical breathing room than Latin type to comfortably accommodate diacritics and tall ascenders.
- **Numbers:** When rendering currency (ر.س, د.إ, etc.), estimated durations, and dates, use tabular figures to maintain horizontal alignment in pricing tiers and comparison tables.

## Layout & Spacing

The layout operates on a standard 8pt spatial baseline structured inside a 12-column responsive fluid grid. All margins and gutters follow Right-to-Left flow principles.

### Responsive Breakpoints & Grid Behavior
- **Mobile (< 768px):** 4 columns, `gutter-mobile` (1rem / 16px), `margin-mobile` (1rem / 16px). Service cards stack single-file. Navigation transitions to a bottom sheet or a top header with an RTL drawer.
- **Tablet (768px - 1024px):** 8 columns, `gutter` (1.5rem / 24px), `margin` (1.5rem / 24px). Service cards display in 2 columns.
- **Desktop (> 1024px):** 12 columns, max container width `1280px` centered with auto-margins, `gutter` (1.5rem / 24px), `margin` (2rem / 32px). Service cards sit in a 3-column or 4-column matrix.

### RTL Flow Rules
- Margin-left in LTR corresponds strictly to `margin-inline-start` (`margin-right` in RTL).
- The brand mark and logo anchor to the top right. Navigation items (`الرئيسية`, `الخدمات`, `طلباتي`) stack toward the right center, and auth CTA actions (`تسجيل الدخول` / `حساب جديد`) anchor to the top left.

## Elevation & Depth

Visual hierarchy uses a refined combination of crisp structural borders (`#E2E8F0`) and soft ambient shadows. Instead of heavy dropshadows, the application relies on low-contrast outlines layered with delicate elevation to preserve cleanliness.

- **Level 0 (Flat / Canvas):** Used for base page canvas (`#FFFFFF`) and container insets (`#F8FAFC`). No shadow. Border: none or hairline `1px solid #E2E8F0`.
- **Level 1 (Card Default):** Used for service cards, profile sections, and filter strips. Border: `1px solid #E2E8F0`. Shadow: `0px 1px 3px 0px rgba(15, 23, 42, 0.05), 0px 1px 2px -1px rgba(15, 23, 42, 0.04)`.
- **Level 2 (Hover & Active Focus):** Used when hovering cards, interactive elements, or sticky RTL search headers. Border: `1px solid #CBD5E1`. Shadow: `0px 10px 15px -3px rgba(15, 23, 42, 0.06), 0px 4px 6px -4px rgba(15, 23, 42, 0.04)`.
- **Level 3 (Modals & Overlays):** Used for booking drawers, date-time pickers, and checkout dialogs. Shadow: `0px 20px 25px -5px rgba(15, 23, 42, 0.1), 0px 8px 10px -6px rgba(15, 23, 42, 0.06)`. Backdrop filter: `blur(4px)` with background `rgba(15, 23, 42, 0.4)`.

## Shapes

The design uses a defined curvature standard where core containers and cards conform to `rounded-xl` (12px / 0.75rem), establishing a modern, welcoming, yet architecturally sturdy profile.

- **Cards & Outer Containers:** `12px` (`0.75rem`) — Applied to service cards, review summaries, booking summaries, and search containers.
- **Interactive Inputs & Buttons:** `8px` (`0.5rem`) — Applied to search bars, text fields, dropdown selectors, and standard buttons.
- **Pills & Status Chips:** `9999px` — Applied to discount tags (`خصم 20%`), urgency markers (`خدمة طارئة`), and operational badges (`متاح الآن`).
- **Media Containers:** Image thumbnails within service cards adopt `8px` inner radius with `overflow-hidden` to preserve visual balance inside `12px` parent cards.

## Components

### Navigation Bar
- **Structure:** Sticky top container, height `72px`, background `#FFFFFF`, border-bottom `1px solid #E2E8F0`.
- **Right Segment:** Fixly logo and branding mark (right-most), accompanied by regional city selector pill (e.g., الرياض).
- **Center Segment:** Nav links (`الرئيسية`, `الخدمات`, `طلباتي`), Cairo medium 15px, text `#64748B`, active link `#2563EB` with a subtle bottom indicator bar.
- **Left Segment:** Direct action CTA (`تسجيل الدخول`), primary button (`اطلب خدمة`), and cart/notification badges.

### Search & Filter Bar
- **Input Container:** Height `48px`, background `#F8FAFC`, border `1px solid #E2E8F0`, rounded `8px`.
- **Icons:** Search magnifying glass placed at the right interior edge (start of input in RTL). Clear button on the left interior edge.
- **Placeholder:** Text `#64748B`, Cairo 14px (e.g., `ابحث عن سباكة، كهرباء، تكييف...`).
- **Focus State:** Background `#FFFFFF`, border `1.5px solid #2563EB`, outer ring `3px rgba(37, 99, 235, 0.12)`.

### Service Cards
- **Base:** Border `1px solid #E2E8F0`, border-radius `12px`, padding `16px`, background `#FFFFFF`, subtle transition on hover.
- **Header:** Category icon/image placeholder with category pill (`سباكة`, `كهرباء`).
- **Body:** Service title (`صيانة وتصليح مكيفات سبليت`) in Cairo SemiBold 16px `#0F172A`. Rating badge with orange star icon and value (`4.9`) alongside completed order count (`+150 طلب`).
- **Footer:** Two-part split layout:
  - Right: Price block with bold accent typography (`ابتداءً من 120 ر.س`) in `#0F172A` with `#F97316` currency highlight.
  - Left: Estimated duration chip (`⏱ 45-60 دقيقة`) in `#F8FAFC` slate pill with `#64748B` text.
- **Action:** Full-width or inline "حجز موعد" button in `#2563EB`.

### Buttons
- **Primary:** Background `#2563EB`, text `#FFFFFF`, Cairo SemiBold 14px/16px, padding `10px 20px`, rounded `8px`. Hover: `#1D4ED8`. Active: `#1E40AF`.
- **Secondary (Emergency/Express):** Background `#F97316`, text `#FFFFFF`. Hover: `#EA580C`.
- **Outline / Ghost:** Background `transparent`, border `1px solid #E2E8F0`, text `#0F172A`. Hover: `#F8FAFC` and border `#CBD5E1`.

### Status Badges & Chips
- **Promo Pill:** Background `#FFEDD5`, text `#C2410C`, font Cairo Bold 12px, rounded `9999px`, padding `4px 10px`.
- **Availability Indicator:** Dot indicator (6px circle `#22C55E`) paired with text `متاح اليوم` in `#15803D`.

### Form Controls (Inputs, Checkbox, Radio)
- **Labels:** Positioned above inputs, right-aligned, Cairo Medium 13px `#0F172A`, mandatory indicators in `#EF4444` (`*`).
- **Text Inputs:** Height `44px`, padding `0 12px`, right-aligned text cursor, RTL native caret.
- **Checkboxes & Radios:** Right-aligned box/circle, `margin-inline-end: 8px` spacing to descriptive text. Active color `#2563EB`.