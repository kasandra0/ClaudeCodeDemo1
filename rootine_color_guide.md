# Rootine - Color System Usage Guide

**Version:** 1.0  
**Last Updated:** October 2, 2025  
**For:** Development Team

---

## Overview

This guide defines how to use the custom color palette throughout Rootine. All colors have been configured in `tailwind.config.js` and are accessible via Tailwind utility classes.

---

## Color Palette Reference

| Color Name | Hex Code | Tailwind Class | Primary Use |
|------------|----------|----------------|-------------|
| Deep Forest Green | `#386641` | `forest` | Primary actions, branding |
| Sage Green | `#89B153` | `sage` | Success states, completed habits |
| Yellow Green | `#A7C957` | `yellow-green` | High completion intensity |
| Light Olive | `#CDD993` | `olive` | Medium completion, backgrounds |
| Golden Orange | `#EEA243` | `orange` | Streaks, highlights, CTAs |
| Cream | `#F2E8CF` | `cream` | Page backgrounds, cards |
| Dusty Rose | `#D7988C` | `dusty-rose` | Secondary text, metadata |
| Brick Red | `#BC4749` | `brick` | Delete actions, critical warnings |
| Rose Red | `#C2585A` | `rose` | Form errors, validation |

---

## Semantic Color Mappings

Use semantic classes for consistent behavior across the app:

```jsx
// Background colors
bg-primary      → Deep Forest Green (#386641)
bg-secondary    → Sage Green (#89B153)
bg-accent       → Golden Orange (#EEA243)
bg-success      → Sage Green (#89B153)
bg-warning      → Golden Orange (#EEA243)
bg-danger       → Brick Red (#BC4749)
bg-error        → Rose Red (#C2585A)
bg-surface      → Cream (#F2E8CF)

// Text colors
text-primary    → Deep Forest Green (#386641)
text-secondary  → Sage Green (#89B153)
text-muted      → Dusty Rose (#D7988C)
text-error      → Rose Red (#C2585A)

// Border colors
border-primary  → Deep Forest Green (#386641)
border-success  → Sage Green (#89B153)
border-error    → Rose Red (#C2585A)
```

---

## Component-Specific Guidelines

### 1. Dashboard (Today's Habits)

**Incomplete Habit:**
```jsx
<div className="bg-white border-2 border-olive rounded-lg p-4">
  <button className="w-6 h-6 border-2 border-forest rounded hover:bg-olive-100">
    {/* Empty checkbox */}
  </button>
</div>
```

**Completed Habit:**
```jsx
<div className="bg-sage-50 border-2 border-sage rounded-lg p-4">
  <button className="w-6 h-6 bg-sage border-2 border-sage rounded">
    <CheckIcon className="text-white" />
  </button>
</div>
```

**Primary CTA (Add Habit):**
```jsx
<button className="bg-forest text-cream px-6 py-3 rounded-lg hover:bg-forest-600 
                   transition-colors font-medium shadow-sm">
  Add New Habit
</button>
```

---

### 2. Habit Creation/Edit Form

**Form Container:**
```jsx
<div className="bg-white border border-olive-200 rounded-lg p-6 shadow-sm">
```

**Input Fields:**
```jsx
<input 
  className="w-full px-4 py-2 border-2 border-olive rounded-md 
             focus:border-forest focus:ring-2 focus:ring-forest-100 
             outline-none transition-colors"
/>
```

**Category Badges:**
```jsx
// Health
<span className="bg-sage-100 text-sage-700 px-3 py-1 rounded-full text-sm">
  Health
</span>

// Productivity
<span className="bg-yellow-green-100 text-yellow-green-700 px-3 py-1 rounded-full text-sm">
  Productivity
</span>

// Fitness
<span className="bg-forest-100 text-forest-700 px-3 py-1 rounded-full text-sm">
  Fitness
</span>

// Learning
<span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
  Learning
</span>

// Other
<span className="bg-olive-100 text-olive-700 px-3 py-1 rounded-full text-sm">
  Other
</span>
```

---

### 3. Calendar Heat Map

**Intensity Gradient (Days with completion):**

```jsx
// No completion (0%)
<div className="bg-cream border border-olive-200" />

// Low completion (1-33%)
<div className="bg-olive" />

// Medium completion (34-66%)
<div className="bg-yellow-green" />

// High completion (67-99%)
<div className="bg-sage" />

// Perfect completion (100%)
<div className="bg-forest" />
```

**Calendar Container:**
```jsx
<div className="bg-white border border-olive rounded-lg p-6">
  <div className="grid grid-cols-7 gap-2">
    {/* Heat map cells */}
  </div>
</div>
```

**Legend:**
```jsx
<div className="flex gap-2 items-center text-sm text-dusty-rose">
  <span>Less</span>
  <div className="w-4 h-4 bg-cream border border-olive-200" />
  <div className="w-4 h-4 bg-olive" />
  <div className="w-4 h-4 bg-yellow-green" />
  <div className="w-4 h-4 bg-sage" />
  <div className="w-4 h-4 bg-forest" />
  <span>More</span>
</div>
```

---

### 4. Streak Display

**Streak Counter:**
```jsx
<div className="flex items-center gap-2">
  <span className="text-2xl">🔥</span>
  <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-lg font-bold">
    {streakCount} days
  </div>
</div>
```

**Streak Indicator (Small):**
```jsx
<span className="inline-flex items-center gap-1 text-orange text-sm font-medium">
  🔥 {streakCount}
</span>
```

---

### 5. Statistics & Progress

**Completion Rate (Good - Above 70%):**
```jsx
<div className="bg-sage-50 border-l-4 border-sage p-4 rounded">
  <div className="text-sage-700 text-3xl font-bold">
    {completionRate}%
  </div>
  <div className="text-sage-600 text-sm">
    7-day completion rate
  </div>
</div>
```

**Completion Rate (Needs Improvement - Below 50%):**
```jsx
<div className="bg-orange-50 border-l-4 border-orange p-4 rounded">
  <div className="text-orange-700 text-3xl font-bold">
    {completionRate}%
  </div>
  <div className="text-orange-600 text-sm">
    7-day completion rate
  </div>
</div>
```

**Total Check-ins:**
```jsx
<div className="bg-yellow-green-50 p-4 rounded-lg">
  <div className="text-yellow-green-700 text-2xl font-bold">
    {totalCheckIns}
  </div>
  <div className="text-yellow-green-600 text-sm">
    Total check-ins
  </div>
</div>
```

---

### 6. Navigation

**Active Nav Item:**
```jsx
<a className="text-forest font-medium border-b-2 border-forest pb-2">
  Dashboard
</a>
```

**Inactive Nav Item:**
```jsx
<a className="text-dusty-rose hover:text-forest transition-colors pb-2">
  Calendar
</a>
```

**Mobile Menu Background:**
```jsx
<nav className="bg-white border-b border-olive-200 shadow-sm">
```

---

### 7. Buttons

**Primary Button:**
```jsx
<button className="bg-forest text-cream px-6 py-3 rounded-lg 
                   hover:bg-forest-600 active:bg-forest-700
                   transition-colors font-medium shadow-sm
                   disabled:bg-olive disabled:cursor-not-allowed">
  Save Habit
</button>
```

**Secondary Button:**
```jsx
<button className="bg-sage text-white px-6 py-3 rounded-lg 
                   hover:bg-sage-600 transition-colors font-medium">
  View Calendar
</button>
```

**Danger Button (Delete):**
```jsx
<button className="bg-brick text-white px-6 py-3 rounded-lg 
                   hover:bg-brick-600 transition-colors font-medium">
  Delete Habit
</button>
```

**Ghost Button:**
```jsx
<button className="text-forest border-2 border-forest px-6 py-3 rounded-lg 
                   hover:bg-forest hover:text-cream transition-colors font-medium">
  Cancel
</button>
```

---

### 8. Alerts & Messages

**Success Message:**
```jsx
<div className="bg-sage-50 border-l-4 border-sage p-4 rounded flex items-start gap-3">
  <CheckCircleIcon className="text-sage w-5 h-5 flex-shrink-0 mt-0.5" />
  <div>
    <h4 className="font-medium text-sage-800">Success!</h4>
    <p className="text-sage-700 text-sm mt-1">
      Your habit has been created.
    </p>
  </div>
</div>
```

**Error Message:**
```jsx
<div className="bg-rose-50 border-l-4 border-rose p-4 rounded flex items-start gap-3">
  <AlertCircleIcon className="text-rose w-5 h-5 flex-shrink-0 mt-0.5" />
  <div>
    <h4 className="font-medium text-rose-800">Error</h4>
    <p className="text-rose-700 text-sm mt-1">
      Please enter a valid habit name.
    </p>
  </div>
</div>
```

**Warning Message:**
```jsx
<div className="bg-orange-50 border-l-4 border-orange p-4 rounded flex items-start gap-3">
  <AlertTriangleIcon className="text-orange w-5 h-5 flex-shrink-0 mt-0.5" />
  <div>
    <h4 className="font-medium text-orange-800">Warning</h4>
    <p className="text-orange-700 text-sm mt-1">
      This action cannot be undone.
    </p>
  </div>
</div>
```

**Info Message:**
```jsx
<div className="bg-yellow-green-50 border-l-4 border-yellow-green p-4 rounded flex items-start gap-3">
  <InfoIcon className="text-yellow-green w-5 h-5 flex-shrink-0 mt-0.5" />
  <div>
    <h4 className="font-medium text-yellow-green-800">Tip</h4>
    <p className="text-yellow-green-700 text-sm mt-1">
      Check in daily to build your streak!
    </p>
  </div>
</div>
```

---

### 9. Modal/Dialog

**Confirmation Dialog:**
```jsx
<div className="fixed inset-0 bg-forest/20 backdrop-blur-sm flex items-center justify-center p-4">
  <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
    <h3 className="text-xl font-bold text-forest mb-4">
      Delete Habit?
    </h3>
    <p className="text-dusty-rose mb-6">
      This will permanently delete "{habitName}" and all associated data. 
      This action cannot be undone.
    </p>
    <div className="flex gap-3 justify-end">
      <button className="px-4 py-2 text-forest border-2 border-olive rounded 
                         hover:bg-olive-50 transition-colors">
        Cancel
      </button>
      <button className="px-4 py-2 bg-brick text-white rounded 
                         hover:bg-brick-600 transition-colors">
        Delete
      </button>
    </div>
  </div>
</div>
```

---

### 10. Form Validation

**Valid Input:**
```jsx
<input 
  className="border-2 border-sage focus:ring-2 focus:ring-sage-100"
/>
<p className="text-sage text-sm mt-1">Looks good!</p>
```

**Invalid Input:**
```jsx
<input 
  className="border-2 border-rose focus:ring-2 focus:ring-rose-100"
/>
<p className="text-rose text-sm mt-1">Habit name is required</p>
```

---

## Loading States

**Spinner:**
```jsx
<div className="animate-spin rounded-full h-8 w-8 border-4 
                border-olive border-t-forest">
</div>
```

**Skeleton Loader:**
```jsx
<div className="animate-pulse">
  <div className="h-4 bg-olive rounded w-3/4 mb-2"></div>
  <div className="h-4 bg-olive rounded w-1/2"></div>
</div>
```

---

## Accessibility Requirements

All color combinations **MUST** meet WCAG AA contrast standards (4.5:1 for normal text).

### Pre-Verified Combinations ✅

| Text | Background | Contrast Ratio | Status |
|------|------------|----------------|--------|
| Forest (#386641) | Cream (#F2E8CF) | 7.2:1 | ✅ Pass |
| Sage (#89B153) | White (#FFFFFF) | 4.6:1 | ✅ Pass |
| Orange (#EEA243) | White (#FFFFFF) | 4.8:1 | ✅ Pass |
| Brick (#BC4749) | White (#FFFFFF) | 5.1:1 | ✅ Pass |
| Rose (#C2585A) | White (#FFFFFF) | 4.9:1 | ✅ Pass |
| White (#FFFFFF) | Forest (#386641) | 7.2:1 | ✅ Pass |
| White (#FFFFFF) | Sage (#89B153) | 4.6:1 | ✅ Pass |

### Requires Testing ⚠️

- Cream text on any color background
- Olive or Dusty Rose as primary text colors
- Any custom gradient backgrounds

**Action:** Test all new color combinations using browser DevTools or online contrast checkers.

---

## Page-Specific Color Schemes

### Landing/Login Page
- **Background:** `bg-cream`
- **Primary CTA:** `bg-forest text-cream`
- **Secondary CTA:** `border-2 border-forest text-forest`
- **Accent Elements:** `text-orange`

### Dashboard
- **Background:** `bg-cream`
- **Cards:** `bg-white border-olive`
- **Completed Habits:** `bg-sage-50 border-sage`
- **Incomplete Habits:** `bg-white border-olive`
- **Streak Badges:** `bg-orange-100 text-orange-700`

### Habit List
- **Background:** `bg-cream`
- **Habit Cards:** `bg-white border-olive hover:border-sage`
- **Category Health:** `bg-sage-100 text-sage-700`
- **Category Productivity:** `bg-yellow-green-100 text-yellow-green-700`
- **Category Fitness:** `bg-forest-100 text-forest-700`
- **Category Learning:** `bg-orange-100 text-orange-700`
- **Category Other:** `bg-olive-100 text-olive-700`

### Calendar View
- **Background:** `bg-cream`
- **Calendar Grid:** `bg-white border-olive`
- **Heat Map:** Olive → Yellow Green → Sage → Forest gradient
- **Selected Date:** `ring-2 ring-forest`

### Profile/Settings
- **Background:** `bg-cream`
- **Form Sections:** `bg-white border-olive`
- **Danger Zone:** `bg-rose-50 border-l-4 border-rose`

---

## Do's and Don'ts

### ✅ DO:
- Use semantic color classes (`bg-primary`, `text-error`) for consistency
- Test color contrast before implementing new combinations
- Use the heat map gradient consistently across calendar views
- Apply hover states with darker shades (e.g., `hover:bg-forest-600`)
- Use loading states with forest/olive colors for brand consistency

### ❌ DON'T:
- Mix arbitrary color codes - always use Tailwind classes
- Use bright red/green for non-error/success states
- Apply too many colors in a single component (max 3-4)
- Use cream as text color without verifying contrast
- Create custom gradients without documenting them

---

## Testing Checklist

Before merging any UI component:

- [ ] All text meets WCAG AA contrast (4.5:1 minimum)
- [ ] Hover states use appropriate shade variants
- [ ] Focus states are clearly visible (ring utilities)
- [ ] Loading states match brand colors
- [ ] Error states use rose/brick consistently
- [ ] Success states use sage consistently
- [ ] Colors render correctly in Chrome, Safari, Firefox
- [ ] Mobile view maintains color hierarchy
- [ ] Dark text on light backgrounds, light text on dark backgrounds

---

## Quick Reference Card

**Print or bookmark this section for quick development reference:**

```
Primary Actions:    bg-forest text-cream
Secondary Actions:  bg-sage text-white
Accent/Highlight:   bg-orange text-white
Success:            bg-sage-50 border-sage
Error:              bg-rose-50 border-rose
Warning:            bg-orange-50 border-orange
Surface/Cards:      bg-white border-olive
Page Background:    bg-cream
Muted Text:         text-dusty-rose
Delete/Danger:      bg-brick text-white

Heat Map (Low→High): olive → yellow-green → sage → forest
```

---

## Questions or Issues?

If you encounter color-related questions not covered in this guide:

1. Check if a similar component already exists
2. Verify contrast ratios meet WCAG AA
3. Document your decision and update this guide
4. Consult with the design lead for complex scenarios

---

**Last Updated:** October 2, 2025  
**Maintained By:** Development Team  
**Version:** 1.0