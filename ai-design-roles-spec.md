# Build Spec — Future of AI Design Roles

A single-page constellation site mapping 8 emerging AI design roles. For leaders planning team structure. Source: MC Dean, *A Constellation of Emerging Design Roles* (marieclairedean.substack.com, Jun 2026).

**Stack:** React + Framer Motion. Mock content only, no backend, no API calls. Single self-contained component. All role content as a typed array at the top of the file.

**Provenance note:** Fields marked `[MAP]` are verbatim from the source. Fields marked `[ADDED]` are written for the leader audience and should be reviewed.

---

## 1. Content (the data array)

8 roles. Each object:

```ts
type Leap = 'short_hop' | 'stretch' | 'big_leap';

interface Role {
  id: string;          // "01"..."08"
  name: string;        // [MAP]
  feeder: string;      // [MAP] ancestral skill
  muscle: string;      // [MAP] new muscle
  leap: Leap;          // [MAP]
  livesIn: string;     // [MAP]
  firstStep: string;   // [MAP]
  jobDescription: string;  // [ADDED]
  coreSkills: string[];    // [ADDED] 5 concrete competencies, craft + AI
  whatGoodLooks: string;   // [ADDED] hiring/calibration bar
  whenYouNeed: string;     // [ADDED] leader signal
}
```

### 01 — Design Engineer
- **feeder → muscle** `[MAP]`: Prototyping & UI craft → Shipping in production code
- **leap** `[MAP]`: Stretch
- **livesIn** `[MAP]`: Product teams, design systems, dev tools
- **firstStep** `[MAP]`: Rebuild a screen as working code with an AI pair.
- **jobDescription** `[ADDED]`: Owns the boundary between design and engineering — turns high-fidelity intent into shipped, production-grade UI. Builds and maintains the design system in code, prototypes in the real stack, and closes the gap between the mockup and main.
- **coreSkills** `[ADDED]`: Front-end implementation (React/TypeScript, CSS) · Design-system engineering (tokens, component libraries) · Production-grade prototyping in the real stack · Codebase fluency & code review · AI pair-programming
- **whatGoodLooks** `[ADDED]`: Ships components engineers actually adopt; their prototypes run on real data and survive code review; reduces design-to-build handoff loss; fluent enough in the codebase to debug their own work.
- **whenYouNeed** `[ADDED]`: Handoff is where your quality dies — pixel intent gets lost between design and dev, and your design system exists in Figma but not in the product.

### 02 — AI Experience Designer
- **feeder → muscle** `[MAP]`: Interaction & research → Designing model behaviour
- **leap** `[MAP]`: Short hop
- **livesIn** `[MAP]`: AI-first products & assistants
- **firstStep** `[MAP]`: Map the states of one AI feature, including when it is wrong.
- **jobDescription** `[ADDED]`: Designs how an AI system behaves, not just how it looks — the conversation, the failure states, the tone, the recovery paths. Maps what the model does when it is right, wrong, uncertain, or refusing.
- **coreSkills** `[ADDED]`: Conversation & interaction design · Behavioural state mapping (right/wrong/uncertain/refusing) · User research for AI products · Error, uncertainty & recovery design · Model-behaviour literacy
- **whatGoodLooks** `[ADDED]`: Treats model behaviour as a designed surface; has a point of view on what the product does when the model is wrong; ships error and uncertainty states as first-class, not afterthoughts; can articulate the felt experience of using the system.
- **whenYouNeed** `[ADDED]`: You're shipping AI features but only designing the happy path — nobody owns what the product feels like when the model fails, hesitates, or hallucinates.

### 03 — Design Orchestrator
- **feeder → muscle** `[MAP]`: Systems & service design → Directing agents
- **leap** `[MAP]`: Stretch
- **livesIn** `[MAP]`: Platform, ops & AI-tooling teams
- **firstStep** `[MAP]`: Automate one repetitive task with a chain of agents.
- **jobDescription** `[ADDED]`: Directs a swarm of AI agents at a problem and holds the taste and quality bar while they work. Designs the workflow, decomposes the problem, sets the standard, and decides what to keep. Less maker, more conductor.
- **coreSkills** `[ADDED]`: Systems & service design · Problem decomposition into agent-shaped tasks · Agent workflow orchestration (chaining, hand-offs) · Quality evaluation of generated output · Taste & curation at scale
- **whatGoodLooks** `[ADDED]`: Can break a fuzzy problem into agent-shaped pieces; knows when to intervene and when to let agents run; holds a consistent quality bar across machine-generated output; ships more by directing than by making.
- **whenYouNeed** `[ADDED]`: Your team's leverage is capped by hands-on output — you need someone who multiplies throughput by orchestrating agents rather than doing every step themselves.

### 04 — Computational Designer
- **feeder → muscle** `[MAP]`: Motion & generative work → Designing with code & parameters
- **leap** `[MAP]`: Big leap
- **livesIn** `[MAP]`: Creative tech, brand, data-viz
- **firstStep** `[MAP]`: Make a tiny generative system for colour or layout in code.
- **jobDescription** `[ADDED]`: Designs systems, not artefacts — generative rules, parametric models, and code that produces design rather than fixed compositions. Works in the medium of parameters: type that responds, layouts that generate, brand systems that flex by rule.
- **coreSkills** `[ADDED]`: Creative coding (JS, shaders, generative tools) · Generative & parametric systems design · Motion & animation · Data visualisation · Rule-based / mathematical design thinking
- **whatGoodLooks** `[ADDED]`: Thinks in systems and constraints rather than final frames; writes code as a design material; produces work that generates variation by design; comfortable where motion, generative art, and data-viz meet.
- **whenYouNeed** `[ADDED]`: Your brand or product needs design that scales and adapts by rule — bespoke, hand-made compositions can't keep up with the surface area.

### 05 — Prompt Designer
- **feeder → muscle** `[MAP]`: UX writing & content → Shaping model responses
- **leap** `[MAP]`: Short hop
- **livesIn** `[MAP]`: Assistants, chat, content & support
- **firstStep** `[MAP]`: Write and test a system prompt for one persona.
- **jobDescription** `[ADDED]`: Shapes what a model says and how it says it — the system prompts, the persona, the guardrails, the voice. Designs the model's responses as a content surface, tuning for accuracy, tone, and consistency across millions of interactions.
- **coreSkills** `[ADDED]`: UX & content writing · System-prompt authoring & structure · Persona & voice design · Prompt testing & iteration against failure cases · Tone, safety & guardrail design
- **whatGoodLooks** `[ADDED]`: Treats a system prompt as a designed artefact; can give a model a coherent, on-brand personality; tests and iterates against real failure cases; balances helpfulness, safety, and voice.
- **whenYouNeed** `[ADDED]`: Your AI product's voice is inconsistent or off-brand, and prompts are being written ad hoc by engineers rather than designed.

### 06 — Context Engineer
- **feeder → muscle** `[MAP]`: Information architecture → Assembling context & memory
- **leap** `[MAP]`: Big leap
- **livesIn** `[MAP]`: Enterprise AI, search & agent platforms
- **firstStep** `[MAP]`: Build a small knowledge base and feed it to a model.
- **jobDescription** `[ADDED]`: Designs what the model knows and remembers — the retrieval, the knowledge base, the memory, the context window. Architects how information is structured, surfaced, and fed to the model so it answers from the right ground truth.
- **coreSkills** `[ADDED]`: Information architecture · Retrieval & RAG design (search, ranking) · Knowledge-base structuring · Memory & context-window design · Taxonomy & data modelling
- **whatGoodLooks** `[ADDED]`: Thinks in retrieval and structure, not just screens; designs knowledge bases and memory as IA problems; understands what context to inject and when; bridges information architecture and AI plumbing.
- **whenYouNeed** `[ADDED]`: Your AI gives generic or wrong answers because it can't reach the right information — the bottleneck is context, not the model.

### 07 — AI Product Strategist
- **feeder → muscle** `[MAP]`: Product & strategy → AI fluency & evaluation
- **leap** `[MAP]`: Stretch
- **livesIn** `[MAP]`: Product leadership & AI startups
- **firstStep** `[MAP]`: Write an eval: 10 cases that define what good looks like.
- **jobDescription** `[ADDED]`: Decides what AI products are worth building and how to tell if they're working. Owns the AI roadmap, the bets, and the evaluation — the criteria, the test cases, the definition of "good enough to ship."
- **coreSkills** `[ADDED]`: Product strategy & roadmapping · Eval design (test cases, success criteria) · AI capability & limitation fluency · Prioritisation & bet-making · Outcome measurement
- **whatGoodLooks** `[ADDED]`: Has genuine AI fluency, not buzzwords; can write an eval that defines what good looks like; makes hard calls on what to build and what to kill; bridges strategy with the real capabilities and limits of models.
- **whenYouNeed** `[ADDED]`: You're making AI product bets on vibes — no shared definition of success, no evals, no clear line between a demo and a shippable product.

### 08 — Responsible AI Designer
- **feeder → muscle** `[MAP]`: Accessibility & ethics → Trust, safety & alignment
- **leap** `[MAP]`: Stretch
- **livesIn** `[MAP]`: Trust & safety, governance, frontier labs
- **firstStep** `[MAP]`: Red-team one feature: where could it harm someone?
- **jobDescription** `[ADDED]`: Designs for trust, safety, and alignment — the guardrails, the harm analysis, the governance. Red-teams features for where they could hurt someone, designs the safety surfaces, and holds the line on responsible deployment.
- **coreSkills** `[ADDED]`: Accessibility & inclusive design · Harm & ethics analysis · Red-teaming & adversarial testing · Trust & safety surface design · AI governance & policy literacy
- **whatGoodLooks** `[ADDED]`: Brings rigour to harm and edge cases, not compliance theatre; red-teams their own work; designs trust and safety as product features; can hold an ethical line under shipping pressure.
- **whenYouNeed** `[ADDED]`: You're deploying AI at scale with no one owning where it could cause harm — safety is an afterthought bolted on before launch, not designed in.

### Leap legend `[MAP]` (verbatim)
- **Short hop** — Adjacent to your craft. Mostly new words and habits, weeks to settle.
- **Stretch** — A new muscle on your foundation. A few months of real practice.
- **Big leap** — A genuinely new discipline. Sustained, often technical, learning.

---

## 2. Structure & flow

1. **Hero** — "One craft. Eight new shapes." (mirrors source headline; "Eight new shapes" in accent). Sub: *Design is in adaptive radiation.* One line on the thesis. One line reframing for leaders: this is a map of the shapes your design team is fanning out into.
2. **Constellation** — the 8 roles as nodes in a star-field, positioned (not a rigid grid). Each node shows number + name + a single-pip leap indicator. This is the primary navigation.
3. **Role detail** — clicking a node opens its full profile (overlay/expanded panel): job description, core skills, feeder → muscle, leap badge + meaning, where it lives, what good looks like, when your team needs it, first step.
4. **Leap legend band** — the 3 tiers explained, with the visual indicator each maps to.
5. **Closing (leader-facing)** — short "how to read this for your team": every role is one existing strength + one new muscle; you're not hiring 8 people, you're identifying which shapes your team is missing.
6. **Attribution** — credit MC Dean's original article, link to the Substack post.

---

## 3. Design language

Apple VisionOS glassmorphism — transparent glass layers, wide spacing, subtle glow/gradient, clear depth and layering. Dark constellation background.

- **Nod to source, not a copy:** keep the orange accent and the numbered 01–08 editorial system from the original map, but render in dark glass with a star-field motif so it reads as a distinct design.
- **Nodes:** glass cards/points with subtle glow; faint connecting lines between them suggesting a constellation; lift + brighten on hover.
- **Leap as visual:** the source's three-pip indicator becomes a glowing tier badge (short hop = 1 lit, stretch = 2, big leap = 3), colour-graded by distance.
- **Role detail:** glass panel rising over a dimmed/blurred field (VisionOS depth).
- **Core skills:** render as small glass chips/pills, not prose — scannable at a glance, wrapping in a row.
- **Type:** clean, generous. Large editorial hero. Accent reserved for the headline word, role numbers, and the feeder→muscle arrow.

---

## 4. Motion (Framer Motion)

- Hero: staggered fade/rise on load.
- Constellation: nodes settle in with slight stagger; connecting lines draw in; gentle ambient drift on the field.
- Node hover: scale + glow lift.
- Role open: panel scales/fades up from the node, background blurs back (shared-layout transition if feasible).
- Scroll: legend and closing reveal on scroll.

---

## 5. Build constraints

- Single self-contained React file. Role content as the typed array above, at the top — trivial to edit.
- Mock content only. No backend, no API, no data fetching.
- No mock data beyond the 8 roles + legend.
- Keep it one file unless a clear reason to split.

## 6. Open items before final build
- Review the 4 `[ADDED]` fields (jobDescription, coreSkills, whatGoodLooks, whenYouNeed) across all 8 — voice and accuracy.
- Confirm node positions: organic scatter vs. loose 2-column rhythm echoing the source.
