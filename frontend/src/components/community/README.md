# Community Contributors Component

Dark mode-enabled Contributors section with neumorphic design.

## Components

### ContributorCard
Individual contributor card displaying avatar, username, and commit count.

**Props:**
- `username` (string): Contributor's username
- `avatar` (string): URL to avatar image
- `commits` (number): Number of commits

**Features:**
- Neumorphic elevated card design
- Sunken avatar with subtle shadow
- Hover effects with scale and shadow transition
- Theme-aware colors for light/dark mode

### ContributorGrid
Responsive grid layout for contributor cards.

**Props:**
- `contributors` (ContributorCardProps[]): Array of contributor data

**Features:**
- Responsive grid (2-6 columns based on screen size)
- Empty state handling
- Optimized spacing

### ContributorsSection
Complete section with heading and grid.

**Props:**
- `contributors` (ContributorCardProps[]): Array of contributor data
- `title` (string, optional): Section title (default: "Contributors")
- `className` (string, optional): Additional CSS classes

## Theme System

### CSS Variables (index.css)
Light mode:
- `--bg-base`: #e0e5ec
- `--bg-elevated`: #e0e5ec
- `--content-primary`: #2d3748
- `--content-secondary`: #718096
- `--theme-primary`: #3b82f6

Dark mode (`.dark` class):
- `--bg-base`: #1a202c
- `--bg-elevated`: #2d3748
- `--content-primary`: #f7fafc
- `--content-secondary`: #a0aec0
- `--theme-primary`: #60a5fa

### Neumorphic Shadows
- `shadow-neu-raised`: Large raised effect
- `shadow-neu-raised-sm`: Small raised effect
- `shadow-neu-sunken`: Inset sunken effect
- `shadow-neu-sunken-subtle`: Subtle inset effect

## Usage

```tsx
import { ContributorsSection } from '@/components/community';

const contributors = [
  {
    username: 'alice_dev',
    avatar: 'https://example.com/avatar.jpg',
    commits: 142,
  },
  // ... more contributors
];

<ContributorsSection contributors={contributors} />
```

## Dark Mode Toggle

Add the `dark` class to the root element:

```tsx
document.documentElement.classList.toggle('dark');
```

## Acceptance Criteria ✅

- [x] Section heading uses `text-content-primary`
- [x] Contributor cards use `bg-bg-elevated` with `shadow-neu-raised-sm`
- [x] Avatars have `shadow-neu-sunken-subtle`
- [x] Usernames use `text-content-primary`
- [x] Commit counts use `text-theme-primary` for emphasis
- [x] Hover states with scale and shadow transitions
- [x] Fully responsive grid layout
- [x] Theme-aware colors for light and dark modes
- [x] Accessible with proper alt text and semantic HTML
