---
name: cvt-learn-ui
description: Use this skill whenever building any UI component, page section, or visual element for CVT Learn. Triggers include: creating React components in apps/web, styling with Tailwind, using shadcn components, building the audit flow, designing course cards, or any question about how something should look or be structured visually. This skill defines the CVT Learn design system and component patterns.
---

# CVT Learn — UI Design System Skill

This skill defines the visual language, component patterns, and interaction rules for the CVT Learn frontend. The design takes inspiration from modern SaaS landing pages (clean layout structure, bold stats banners, split-column heroes, highlighted pricing cards) and applies it to a dark-mode, system-diagram-first aesthetic. Build on shadcn/ui components — always extend, never replace.

---

## Design Language in One Sentence

> Dark. Confident. System-driven. No photos. No fluff. Every element earns its place.

---

## Brand Tokens

Add to `tailwind.config.ts`:

```ts
theme: {
  extend: {
    colors: {
      background:   '#0A0A0A',
      surface:      '#111111',
      surfaceHigh:  '#1A1A1A',
      border:       '#222222',
      borderGlow:   '#3B82F6',
      primary:      '#3B82F6',
      primaryHover: '#2563EB',
      secondary:    '#8B5CF6',
      textPrimary:  '#F5F5F5',
      textMuted:    '#9CA3AF',
      textDim:      '#6B7280',
      success:      '#10B981',
      danger:       '#EF4444',
    },
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
    },
    borderRadius: {
      card:  '16px',
      btn:   '10px',
      badge: '999px',
      input: '10px',
    },
    boxShadow: {
      glow:       '0 0 0 1px #3B82F6, 0 0 20px rgba(59,130,246,0.15)',
      glowPurple: '0 0 0 1px #8B5CF6, 0 0 20px rgba(139,92,246,0.15)',
      card:       '0 1px 3px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.3)',
    },
  }
}
```

Add to `globals.css`:

```css
@layer base {
  :root {
    --background: 0 0% 4%;
    --foreground: 0 0% 96%;
  }

  body {
    @apply bg-background text-textPrimary font-sans;
    scroll-behavior: smooth;
  }
}

@layer utilities {
  .text-display { @apply text-6xl font-extrabold leading-[1.1] tracking-tight; }
  .text-h1      { @apply text-5xl font-bold leading-[1.15]; }
  .text-h2      { @apply text-3xl font-bold leading-[1.2]; }
  .text-h3      { @apply text-xl font-semibold leading-[1.3]; }
  .text-body    { @apply text-base font-normal leading-[1.7]; }
  .text-small   { @apply text-sm font-normal leading-[1.6]; }
  .text-label   { @apply text-xs font-medium tracking-widest uppercase; }
}
```

---

## Layout Rules

```
Max content width:        max-w-6xl mx-auto px-6
Section vertical padding: py-24 lg:py-32 (desktop) / py-16 (mobile)
Card padding:             p-6 (default) / p-8 (featured)
Grid gap:                 gap-6 (tight) / gap-8 (default) / gap-12 (loose)

Hero:        2-col — grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12
Stats bar:   3-col — grid grid-cols-3 (no responsive collapse — numbers stay side by side)
Course grid: 4-col — grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6
Pricing:     2x2   — grid grid-cols-1 md:grid-cols-2 gap-6
```

---

## Core Components

### NavBar

```tsx
// Sticky glassmorphism nav
<nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
  <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
    {/* Logo */}
    <span className="text-primary font-bold text-xl">CVT Learn</span>

    {/* Centre links — hidden mobile */}
    <div className="hidden md:flex items-center gap-8">
      {['Courses', 'Pricing', 'About'].map((link) => (
        <a key={link} className="text-textMuted hover:text-textPrimary text-sm transition-colors">
          {link}
        </a>
      ))}
    </div>

    {/* Right buttons */}
    <div className="flex items-center gap-3">
      <Button variant="outline" size="sm">See Courses</Button>
      <Button size="sm" className="shadow-glow">Audit My Business</Button>
    </div>
  </div>
</nav>
```

### Button Variants

Extend shadcn Button via `components.json` or className overrides:

```tsx
// Primary (default)
<Button className="bg-primary hover:bg-primaryHover text-white rounded-btn px-6 py-2.5 transition-colors">
  Reserve My Seat
</Button>

// Glow (hero CTAs only)
<Button className="bg-primary hover:bg-primaryHover text-white rounded-btn px-8 py-3.5 text-lg shadow-glow hover:shadow-none transition-shadow">
  Find My Biggest System Gap — Free
</Button>

// Outline (secondary CTAs)
<Button variant="outline" className="border-border hover:border-borderGlow text-textPrimary rounded-btn transition-colors">
  Learn More
</Button>

// Ghost (nav links, back buttons)
<Button variant="ghost" className="text-textMuted hover:text-textPrimary">
  ← Back
</Button>
```

### SystemCard (Course Card)

```tsx
type SystemCardProps = {
  emoji: string
  name: string
  tagline: string
  price: number
  sessions: number
  whatYouBuild: string[]
  featured?: boolean
  onCTA?: () => void
}

export function SystemCard({ emoji, name, tagline, price, sessions, whatYouBuild, featured = false, onCTA }: SystemCardProps) {
  return (
    <div className={cn(
      'bg-surface rounded-card p-6 shadow-card border transition-all duration-300 flex flex-col',
      featured
        ? 'border-2 border-primary shadow-glow'
        : 'border-border hover:border-borderGlow hover:shadow-glow'
    )}>
      {featured && (
        <span className="text-label text-primary mb-4 self-start">Most Impactful</span>
      )}

      <span className="text-3xl mb-3">{emoji}</span>
      <h3 className="text-h3 text-textPrimary">{name}</h3>
      <p className="text-small text-textMuted mt-1">{tagline}</p>

      <div className="border-t border-border my-5" />

      <ul className="space-y-2 flex-1">
        {whatYouBuild.map((item) => (
          <li key={item} className="flex items-start gap-2 text-small text-textMuted">
            <span className="text-primary mt-0.5">•</span>
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <p className="text-4xl font-bold text-primary">${price.toLocaleString()}</p>
        <p className="text-small text-textDim mt-0.5">{sessions} sessions / 4 weeks</p>
        <Button
          onClick={onCTA}
          className={cn('w-full mt-4 rounded-btn', featured && 'shadow-glow')}
        >
          Join Next Cohort →
        </Button>
      </div>
    </div>
  )
}
```

### StatsBar

```tsx
const stats = [
  { value: '4', label: 'Courses built around real business systems' },
  { value: '32hrs', label: 'Of live implementation per course' },
  { value: '0', label: 'Theory — every session builds something real' },
]

export function StatsBar() {
  return (
    <section className="w-full py-12 bg-gradient-to-r from-[#1E3A5F] to-[#1a1040] border-y border-primary/20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-3 divide-x divide-white/10">
        {stats.map((stat) => (
          <div key={stat.value} className="px-8 text-center">
            <p className="text-5xl font-bold text-white">{stat.value}</p>
            <p className="text-small text-textMuted mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
```

### AuditFlow (Multi-Step)

The audit is a single client component with step-based conditional rendering. No routing between steps.

```tsx
type AuditPath = 'automation' | 'seo' | 'ads' | 'content'
type AuditStep = 'select' | 'q1' | 'q2' | 'q3' | 'q4' | 'results'

export function AuditFlow() {
  const [step, setStep] = useState<AuditStep>('select')
  const [path, setPath] = useState<AuditPath | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [selectedOption, setSelectedOption] = useState<number | null>(null)

  const currentQuestionIndex = ['q1','q2','q3','q4'].indexOf(step)
  const progress = step === 'select' ? 0
    : step === 'results' ? 100
    : ((currentQuestionIndex + 1) / 4) * 100

  const handlePathSelect = (selected: AuditPath) => {
    setPath(selected)
    setStep('q1')
  }

  const handleAnswer = () => {
    if (selectedOption === null) return
    const newAnswers = [...answers, selectedOption]
    setAnswers(newAnswers)
    setSelectedOption(null)
    const steps: AuditStep[] = ['q1', 'q2', 'q3', 'q4', 'results']
    const nextStep = steps[steps.indexOf(step) + 1]
    setStep(nextStep)
  }

  const handleBack = () => {
    const steps: AuditStep[] = ['select', 'q1', 'q2', 'q3', 'q4']
    setStep(steps[steps.indexOf(step) - 1])
    setAnswers(answers.slice(0, -1))
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-24">
      {/* Progress bar */}
      {step !== 'select' && (
        <div className="w-full h-1 bg-border rounded-full mb-12">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Step content */}
      {step === 'select' && <AuditSelectPath onSelect={handlePathSelect} />}
      {['q1','q2','q3','q4'].includes(step) && path && (
        <AuditQuestion
          question={auditQuestions[path][currentQuestionIndex]}
          selectedOption={selectedOption}
          onSelect={setSelectedOption}
          onNext={handleAnswer}
          onBack={handleBack}
          canGoBack={step !== 'q1'}
        />
      )}
      {step === 'results' && path && (
        <AuditResults path={path} answers={answers} />
      )}
    </div>
  )
}
```

#### AuditQuestion component

```tsx
// One question per render. Options are full-width selectable cards.
export function AuditQuestion({ question, selectedOption, onSelect, onNext, onBack, canGoBack }) {
  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-h2 text-textPrimary text-center">{question.text}</h2>

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={cn(
              'w-full text-left rounded-card px-5 py-4 border transition-all duration-200 text-body',
              selectedOption === i
                ? 'border-primary bg-primary/10 text-textPrimary'
                : 'border-border bg-surface text-textMuted hover:border-borderGlow'
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        {canGoBack ? (
          <Button variant="ghost" onClick={onBack}>← Back</Button>
        ) : <div />}
        <Button
          onClick={onNext}
          disabled={selectedOption === null}
          className="shadow-glow disabled:opacity-40 disabled:shadow-none"
        >
          Next →
        </Button>
      </div>
    </div>
  )
}
```

### SessionTimeline

```tsx
export function SessionTimeline({ sessions }: { sessions: { title: string; description: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="flex flex-col">
      {sessions.map((session, i) => (
        <div key={i} className="flex gap-4">
          {/* Connector */}
          <div className="flex flex-col items-center">
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0',
              open === i ? 'bg-primary' : 'bg-surfaceHigh border border-border'
            )}>
              {i + 1}
            </div>
            {i < sessions.length - 1 && (
              <div className={cn('w-0.5 flex-1 my-1', open === i ? 'bg-primary' : 'bg-border')} />
            )}
          </div>

          {/* Content */}
          <div className="pb-6 flex-1">
            <button
              className="text-left text-h3 text-textPrimary hover:text-primary transition-colors w-full"
              onClick={() => setOpen(open === i ? null : i)}
            >
              {session.title}
            </button>
            {open === i && (
              <p className="text-small text-textMuted mt-2 leading-relaxed">
                {session.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
```

### HeroDiagram (SVG — no images)

```tsx
// Two panels: left = disconnected tools (grey, dashed), right = connected system (blue, animated)
export function HeroDiagram() {
  return (
    <div className="relative w-full h-80 lg:h-full">
      <svg viewBox="0 0 500 400" className="w-full h-full" aria-hidden="true">
        {/* Left panel — disconnected */}
        <g opacity="0.5">
          <rect x="20"  y="40"  width="80" height="36" rx="8" fill="#1A1A1A" stroke="#374151" strokeWidth="1.5"/>
          <text x="60"  y="63"  textAnchor="middle" fill="#6B7280" fontSize="11">ChatGPT</text>
          <rect x="130" y="120" width="80" height="36" rx="8" fill="#1A1A1A" stroke="#374151" strokeWidth="1.5"/>
          <text x="170" y="143" textAnchor="middle" fill="#6B7280" fontSize="11">Meta Ads</text>
          <rect x="20"  y="200" width="80" height="36" rx="8" fill="#1A1A1A" stroke="#374151" strokeWidth="1.5"/>
          <text x="60"  y="223" textAnchor="middle" fill="#6B7280" fontSize="11">WhatsApp</text>
          <rect x="130" y="280" width="80" height="36" rx="8" fill="#1A1A1A" stroke="#374151" strokeWidth="1.5"/>
          <text x="170" y="303" textAnchor="middle" fill="#6B7280" fontSize="11">Content</text>
          {/* Dashed broken lines between nodes */}
          <line x1="100" y1="58" x2="130" y2="138" stroke="#374151" strokeWidth="1.5" strokeDasharray="4 4"/>
          <line x1="60"  y1="76" x2="60"  y2="200" stroke="#374151" strokeWidth="1.5" strokeDasharray="4 4"/>
          <line x1="170" y1="156" x2="170" y2="280" stroke="#374151" strokeWidth="1.5" strokeDasharray="4 4"/>
        </g>

        {/* Divider */}
        <line x1="250" y1="20" x2="250" y2="380" stroke="#222222" strokeWidth="1.5" strokeDasharray="6 4"/>
        <text x="250" y="200" textAnchor="middle" fill="#4B5563" fontSize="12" fontWeight="500">vs</text>

        {/* Right panel — connected system */}
        <g>
          <rect x="270" y="40"  width="90" height="36" rx="8" fill="#1E3A5F" stroke="#3B82F6" strokeWidth="1.5"/>
          <text x="315" y="63"  textAnchor="middle" fill="#93C5FD" fontSize="11">ChatGPT</text>
          <rect x="390" y="120" width="90" height="36" rx="8" fill="#1E3A5F" stroke="#3B82F6" strokeWidth="1.5"/>
          <text x="435" y="143" textAnchor="middle" fill="#93C5FD" fontSize="11">Meta Ads</text>
          <rect x="270" y="200" width="90" height="36" rx="8" fill="#1E3A5F" stroke="#3B82F6" strokeWidth="1.5"/>
          <text x="315" y="223" textAnchor="middle" fill="#93C5FD" fontSize="11">WhatsApp</text>
          <rect x="390" y="280" width="90" height="36" rx="8" fill="#1E3A5F" stroke="#3B82F6" strokeWidth="1.5"/>
          <text x="435" y="303" textAnchor="middle" fill="#93C5FD" fontSize="11">Content</text>
          {/* Solid animated connector lines */}
          <line x1="360" y1="58" x2="390" y2="138" stroke="#3B82F6" strokeWidth="2">
            <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite"/>
          </line>
          <line x1="315" y1="76" x2="315" y2="200" stroke="#3B82F6" strokeWidth="2">
            <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="2s" begin="0.5s" repeatCount="indefinite"/>
          </line>
          <line x1="435" y1="156" x2="435" y2="280" stroke="#3B82F6" strokeWidth="2">
            <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="2s" begin="1s" repeatCount="indefinite"/>
          </line>
          <line x1="360" y1="218" x2="390" y2="298" stroke="#3B82F6" strokeWidth="2">
            <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="2s" begin="1.5s" repeatCount="indefinite"/>
          </line>
        </g>

        {/* Labels */}
        <text x="110" y="370" textAnchor="middle" fill="#6B7280" fontSize="11">Using technology</text>
        <text x="385" y="370" textAnchor="middle" fill="#3B82F6" fontSize="11" fontWeight="500">Building with it</text>
      </svg>
    </div>
  )
}
```

---

## Interaction Rules

```
Card hover:         border → borderGlow, shadow → shadow-glow   (200ms ease)
Button hover:       bg darkens to primaryHover                  (150ms ease)
Button active:      scale(0.98)                                 (100ms)
Audit step change:  fade out/in                                 (200ms)
Progress bar:       width transition                            (300ms ease)
Timeline expand:    height transition via max-h                 (250ms ease)
Stats numbers:      count-up on IntersectionObserver entry
```

---

## Absolute Hard Rules

```
❌ No stock photos or raster images — SVG diagrams only
❌ No light mode — dark mode only, no ThemeProvider toggle
❌ No carousels or sliders
❌ No emojis as icons in production UI — use Lucide React icons (emojis only in course cards as brand touch)
❌ No lorem ipsum — all placeholder text from the CVT Learn copy document
❌ Do not use Tailwind's default blue (blue-500 = #3B82F6 — that IS our primary, but always use 'primary' token, not 'blue-500' directly)
❌ Never use <img> tags — SVG only for diagrams, next/image for any future photography

✅ Every section has exactly one primary CTA
✅ All buttons are w-full on screens below md breakpoint
✅ Audit flow state lives in React — no URL params, no backend calls until results step
✅ shadcn components always used as the base — style via className, never override component internals
✅ cn() utility from shadcn used for all conditional className merging
✅ Skeleton loaders for all async content (not spinners alone)
✅ All interactive elements have focus-visible styles for keyboard accessibility
```