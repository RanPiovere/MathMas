# Design Guidelines: Advanced Mathematics Calculator

## Design Approach
**System**: Material Design 3 with dark mode focus - optimal for complex mathematical interfaces requiring clarity, structured data display, and extensive form controls.

**Core Principles**:
- Mathematical precision in visual hierarchy
- Clear functional organization
- Minimal visual distractions for focused calculation work
- Professional academic aesthetic

## Color Palette

**Dark Mode (Primary)**:
- Background: 220 15% 8% (deep slate)
- Surface: 220 12% 12% (elevated slate)
- Surface Variant: 220 10% 16% (cards/inputs)
- Primary: 210 100% 65% (bright blue for CTAs)
- Primary Container: 210 100% 20% (button backgrounds)
- Secondary: 180 60% 55% (teal for secondary actions)
- On-Surface: 220 10% 95% (primary text)
- On-Surface Variant: 220 8% 70% (secondary text)
- Success: 140 60% 50% (calculation success)
- Error: 0 70% 60% (input errors)
- Border: 220 10% 25% (dividers/outlines)

## Typography
**Fonts**: 
- Primary: 'Inter' (Google Fonts) - UI text, labels, buttons
- Monospace: 'JetBrains Mono' (Google Fonts) - mathematical expressions, results, code

**Scale**:
- Heading 1: text-3xl font-semibold (calculator section titles)
- Heading 2: text-xl font-medium (subsection headers)
- Body: text-base (input labels, descriptions)
- Mathematical Display: text-lg font-mono (formulas, results)
- Small: text-sm (helper text, hints)

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8 for consistent rhythm
- Component gaps: gap-4
- Section padding: p-6 to p-8
- Card spacing: space-y-6
- Form field spacing: space-y-4

**Grid Structure**:
- Sidebar navigation: w-64 (calculator mode selector)
- Main content: flex-1 with max-w-4xl mx-auto
- Two-column input/output: grid-cols-1 lg:grid-cols-2

## Component Library

**Navigation**:
- Vertical sidebar with icon + text navigation items
- Active state: primary color background with rounded corners
- Categories: Calculus, Linear Algebra, Complex Numbers, Limits & Series, Differential Equations

**Input Components**:
- Text inputs: Rounded corners (rounded-lg), border-2, focus ring in primary color
- Math expression input: Monospace font with syntax highlighting suggestions
- Matrix input: Grid-based input fields with dynamic size controls
- Dropdown selectors: For operation types (derivative order, integral type, etc.)
- Number steppers: For precision, iteration limits

**Display Components**:
- Result cards: Elevated surface with subtle shadow, rounded-xl
- Step-by-step solution: Accordion-style expandable sections
- Mathematical notation: Rendered using KaTeX library (CDN)
- Error messages: Error color with icon, rounded corners
- Success indicators: Success color with checkmark

**Buttons**:
- Primary: bg-primary text-white rounded-lg px-6 py-3
- Secondary: border-2 border-secondary text-secondary rounded-lg px-6 py-3
- Icon buttons: p-2 rounded-md hover state

**Cards & Containers**:
- Calculator cards: bg-surface-variant rounded-xl p-6 border border-border
- Result display: bg-surface rounded-lg p-6 border-l-4 border-primary
- Input sections: bg-surface rounded-lg p-4

**Forms**:
- Label above input pattern
- Helper text below inputs in muted color
- Real-time validation feedback
- Clear/reset buttons with icon

**Data Display**:
- Matrix display: Grid with bordered cells, monospace numbers
- Complex numbers: Highlighted real/imaginary parts with color coding
- Equation steps: Numbered list with mathematical expressions
- Variable tables: Striped rows for readability

## Interaction Patterns

**Calculator Flow**:
1. Select calculation type from sidebar
2. Input mathematical expression/data
3. Configure options (if any)
4. Calculate button triggers computation
5. Results display with step-by-step solution option

**Micro-interactions**:
- Button press: Subtle scale-95 on active
- Input focus: Border color transition + ring
- Result reveal: Slide-down fade-in animation (duration-200)
- Error shake: Gentle horizontal shake on invalid input
- Copy result: Click-to-copy with tooltip confirmation

## Accessibility
- High contrast text (WCAG AAA on dark backgrounds)
- Focus indicators on all interactive elements
- Keyboard navigation for all calculator functions
- ARIA labels for mathematical symbols and operations
- Screen reader friendly result announcements

## No Images Required
This is a utility application - no hero images or decorative graphics needed. Focus is entirely on functional UI and mathematical content display.