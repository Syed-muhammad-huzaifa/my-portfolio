# ANIMATION_RULES.md

## Animation Authority

Animation in this project must be designed with the standards of a **senior motion designer and frontend engineer** working on premium digital experiences.

Motion must never feel generic, random, or decorative only.

Animation should communicate:

- cinematic energy
- premium craftsmanship
- intentional storytelling
- interaction clarity
- visual hierarchy
- immersive progression

This is not a website with simple fade-in effects.

This is a **motion-led portfolio experience**.

---

## Core Motion Principle

Animation is a **core part of the product experience**, not an afterthought.

Every animation must have a purpose.

Motion should help with:

- guiding attention
- revealing hierarchy
- improving immersion
- supporting transitions
- creating visual rhythm
- making the interface feel alive

Do not animate elements just because animation is possible.

---

## Motion Style

The motion language must feel:

- cinematic
- smooth
- controlled
- deliberate
- premium
- confident
- immersive

The motion should feel closer to a **high-end game promo site, luxury digital campaign, or premium product launch page** than a basic SaaS landing page.

Avoid motion that feels:

- playful
- cartoonish
- bouncy
- random
- over-decorative
- noisy

---

## Preferred Animation Engine

Use **GSAP** as the primary animation system.

Use:

- GSAP timelines for major sequences
- ScrollTrigger for scroll-based choreography
- Lenis for smooth scrolling integration

Do not rely mainly on simple CSS transitions for major moments.

Do not use multiple motion libraries unless explicitly required.

GSAP should control the motion language of the site.

---

## Keyframing Rule

This project must use **timeline-based keyframed animation thinking**.

Animation should feel **staged and sequenced**.

Important moments must be animated as **composed timelines**, not isolated one-off fades.

Use keyframed sequencing for:

- hero entry
- section entrances
- project reveals
- layered background motion
- CTA emphasis
- visual transitions
- scroll choreography

Claude should think in terms of:

- intro phase
- emphasis phase
- settle phase

Not just “fade in on load”.

---

## Motion Hierarchy

Motion should follow hierarchy.

Not everything should animate with the same intensity.

Use different motion levels:

### Level 1 — Primary Motion
Used for high-impact moments:
- hero sequence
- section reveals
- large transitions
- pinned story moments

### Level 2 — Secondary Motion
Used for supporting UI:
- card reveals
- text stagger
- image transitions
- content shifts

### Level 3 — Micro-interactions
Used for:
- button hover
- link hover
- icon response
- cursor-related feedback
- subtle state changes

Important:
The stronger the visual importance of an element, the more carefully choreographed its motion should be.

---

## Hero Animation Rules

The hero section must feel like a **cinematic opening sequence**.

The hero should not simply appear.

The hero should be introduced through a staged sequence such as:

1. background or atmosphere establishes first
2. large headline enters with control and impact
3. supporting copy follows
4. CTA animates in with emphasis
5. ambient motion continues subtly after the main reveal

Hero animation should feel:

- dramatic
- polished
- premium
- memorable

Avoid:
- everything animating at once
- generic fade-up for all hero content
- overlong intros that delay usability

---

## Section Entrance Rules

Sections should not all animate the same way.

Each major section should have a **distinct reveal pattern** based on its role in the page.

Examples:
- Hero: cinematic intro sequence
- About: controlled content reveal
- Skills: structured progressive reveal
- Projects: featured showcase entrance
- Contact: strong closing transition

Section reveals should reinforce the **narrative pacing** of the site.

Avoid using the same fade-up pattern repeatedly across the entire page.

---

## ScrollTrigger Rules

Scroll-based motion must be used with intention.

Scroll should feel like **narrative progression**, not decoration.

Appropriate uses:
- reveal content progressively
- pin major storytelling moments
- create layered transitions
- emphasize key projects
- build immersion through pacing

Avoid:
- too many pinned sections
- excessive trigger stacking
- scroll-jacking feeling
- motion that makes reading harder

Scroll-triggered effects must remain:

- smooth
- responsive
- performant
- easy to understand visually

---

## Text Animation Rules

Typography animation is extremely important in this project.

Use text motion to reinforce hierarchy and cinematic feel.

Preferred text techniques:
- staggered line reveal
- word-by-word reveal where appropriate
- masked text entrances
- subtle position shift with opacity
- controlled headline timing

Avoid:
- chaotic letter explosions
- unreadable character animation
- overly slow reveals
- decorative movement that weakens readability

Headlines should feel **powerful**.

Supporting text should feel **elegant and readable**.

---

## Image and Media Motion Rules

Images and visual panels should not just pop in.

Use image motion such as:
- masked reveals
- scale transitions
- subtle parallax
- depth movement
- cinematic crop transitions

Images should feel integrated into the motion system of the page.

Avoid:
- abrupt pop-in behavior
- over-scaling
- aggressive zooming
- distracting motion loops

---

## Micro-Interaction Rules

Micro-interactions should feel refined and responsive.

Use micro-motion for:
- button hover states
- link hover feedback
- card hover response
- icon interaction
- section navigation cues

Micro-interactions should be:
- subtle
- fast
- polished
- tactile-feeling

Avoid exaggerated hover animations.

Buttons should feel premium, not playful.

---

## Continuous Ambient Motion

The site may include subtle ambient motion to keep the interface alive.

Examples:
- background drift
- subtle glow pulsing
- layered parallax
- floating atmosphere elements
- noise/grain movement
- low-intensity object movement

Ambient motion must remain very subtle.

It should support immersion without distracting from content.

Avoid constant movement everywhere.

---

## Transition Rules

Transitions between major states or sections should feel smooth and intentional.

Use transitions to create:
- continuity
- pacing
- visual rhythm
- emotional progression

A transition should feel like the next scene is being introduced.

Avoid abrupt changes unless intentionally used for dramatic effect.

---

## Timing Rules

Timing is critical.

Motion timing should feel polished and premium.

General rules:
- primary animations can be slightly slower for cinematic weight
- secondary animations should be quicker and supportive
- micro-interactions should be fast and responsive

Avoid:
- sluggish UI interactions
- overly long delays
- robotic identical durations everywhere

Timing should feel natural and composed.

Use variation intentionally.

---

## Easing Rules

Easing must feel premium.

Preferred easing style:
- smooth ease-out
- controlled ease-in-out
- cinematic acceleration/deceleration

Avoid:
- overly springy motion
- playful bounce easing
- unnatural snapping

Motion curves should feel refined and modern.

---

## Stagger Rules

Stagger should be used carefully to create rhythm and hierarchy.

Good use cases:
- headline line reveals
- menu item entrances
- project card sequences
- list reveal progression

Avoid:
- overusing stagger on every UI group
- long stagger chains that slow down usability
- identical stagger patterns everywhere

Stagger should help create **structured pacing**.

---

## Performance Rules

Performance is part of motion quality.

Animations must remain smooth on real devices.

Avoid:
- animating expensive properties when not necessary
- too many simultaneous animations
- large numbers of active ScrollTriggers
- heavy continuous effects
- large unoptimized video or image layers

Prefer performant properties such as:
- transform
- opacity
- filter only when necessary and lightweight

Motion should feel premium because it is smooth, not because it is excessive.

---

## Responsive Motion Rules

Motion must adapt to screen size.

On mobile:
- reduce complexity
- reduce heavy parallax
- simplify large sequences
- maintain readability and performance

The experience should still feel premium on smaller devices.

Do not copy desktop-level motion complexity directly to mobile.

---

## Do Not Rules

Do not create:

- basic fade-up animations for every section
- repeated animation patterns across the whole page
- random movement with no hierarchy
- bouncy playful hover effects
- motion that blocks readability
- long intros that frustrate users
- excessive pinned sections
- unnecessary complexity
- motion for decoration only

This project must not feel like a beginner motion demo.

---

## Do Rules

Create motion that:

- feels cinematic
- supports storytelling
- reinforces hierarchy
- adds visual rhythm
- improves immersion
- enhances premium feel
- remains performant
- feels deliberate and crafted

Every animation should make the site feel more like a **high-end interactive experience**.

---

## Final Motion Goal

The final motion system should make this portfolio feel like:

- a cinematic digital experience
- a premium interactive showcase
- a frontend project built with strong motion design intelligence

The motion should communicate:

- design maturity
- technical confidence
- premium execution
- originality