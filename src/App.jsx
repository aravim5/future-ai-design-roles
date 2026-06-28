import { useState, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion'

/* ------------------------------------------------------------------ */
/*  CONTENT — the data array. Edit roles here.                         */
/*  [MAP]   = verbatim from MC Dean, "A Constellation of Emerging       */
/*            Design Roles" (marieclairedean.substack.com, Jun 2026).   */
/*  [ADDED] = written for the leader audience; review for voice/accuracy*/
/* ------------------------------------------------------------------ */

/** @typedef {'short_hop' | 'stretch' | 'big_leap'} Leap */

const LEAP_META = {
  short_hop: {
    label: 'Short hop',
    pips: 1,
    color: 'var(--tier-1)',
    meaning:
      'Adjacent to your craft. Mostly new words and habits, weeks to settle.',
  },
  stretch: {
    label: 'Stretch',
    pips: 2,
    color: 'var(--tier-2)',
    meaning: 'A new muscle on your foundation. A few months of real practice.',
  },
  big_leap: {
    label: 'Big leap',
    pips: 3,
    color: 'var(--tier-3)',
    meaning:
      'A genuinely new discipline. Sustained, often technical, learning.',
  },
}

/** @type {Array<{id:string,name:string,feeder:string,muscle:string,leap:Leap,livesIn:string,firstStep:string,jobDescription:string,coreSkills:string[],whatGoodLooks:string,whenYouNeed:string,pos:{x:number,y:number}}>} */
const ROLES = [
  {
    id: '01',
    name: 'Design Engineer',
    feeder: 'Prototyping & UI craft',
    muscle: 'Shipping in production code',
    leap: 'stretch',
    livesIn: 'Product teams, design systems, dev tools',
    firstStep: 'Rebuild a screen as working code with an AI pair.',
    jobDescription:
      'Owns the boundary between design and engineering — turns high-fidelity intent into shipped, production-grade UI. Builds and maintains the design system in code, prototypes in the real stack, and closes the gap between the mockup and main.',
    coreSkills: [
      'Front-end implementation (React/TypeScript, CSS)',
      'Design-system engineering (tokens, component libraries)',
      'Production-grade prototyping in the real stack',
      'Codebase fluency & code review',
      'AI pair-programming',
    ],
    whatGoodLooks:
      'Ships components engineers actually adopt; their prototypes run on real data and survive code review; reduces design-to-build handoff loss; fluent enough in the codebase to debug their own work.',
    whenYouNeed:
      'Handoff is where your quality dies — pixel intent gets lost between design and dev, and your design system exists in Figma but not in the product.',
    pos: { x: 18, y: 24 },
  },
  {
    id: '02',
    name: 'AI Experience Designer',
    feeder: 'Interaction & research',
    muscle: 'Designing model behaviour',
    leap: 'short_hop',
    livesIn: 'AI-first products & assistants',
    firstStep: 'Map the states of one AI feature, including when it is wrong.',
    jobDescription:
      'Designs how an AI system behaves, not just how it looks — the conversation, the failure states, the tone, the recovery paths. Maps what the model does when it is right, wrong, uncertain, or refusing.',
    coreSkills: [
      'Conversation & interaction design',
      'Behavioural state mapping (right/wrong/uncertain/refusing)',
      'User research for AI products',
      'Error, uncertainty & recovery design',
      'Model-behaviour literacy',
    ],
    whatGoodLooks:
      'Treats model behaviour as a designed surface; has a point of view on what the product does when the model is wrong; ships error and uncertainty states as first-class, not afterthoughts; can articulate the felt experience of using the system.',
    whenYouNeed:
      "You're shipping AI features but only designing the happy path — nobody owns what the product feels like when the model fails, hesitates, or hallucinates.",
    pos: { x: 44, y: 14 },
  },
  {
    id: '03',
    name: 'Design Orchestrator',
    feeder: 'Systems & service design',
    muscle: 'Directing agents',
    leap: 'stretch',
    livesIn: 'Platform, ops & AI-tooling teams',
    firstStep: 'Automate one repetitive task with a chain of agents.',
    jobDescription:
      'Directs a swarm of AI agents at a problem and holds the taste and quality bar while they work. Designs the workflow, decomposes the problem, sets the standard, and decides what to keep. Less maker, more conductor.',
    coreSkills: [
      'Systems & service design',
      'Problem decomposition into agent-shaped tasks',
      'Agent workflow orchestration (chaining, hand-offs)',
      'Quality evaluation of generated output',
      'Taste & curation at scale',
    ],
    whatGoodLooks:
      'Can break a fuzzy problem into agent-shaped pieces; knows when to intervene and when to let agents run; holds a consistent quality bar across machine-generated output; ships more by directing than by making.',
    whenYouNeed:
      "Your team's leverage is capped by hands-on output — you need someone who multiplies throughput by orchestrating agents rather than doing every step themselves.",
    pos: { x: 72, y: 22 },
  },
  {
    id: '04',
    name: 'Computational Designer',
    feeder: 'Motion & generative work',
    muscle: 'Designing with code & parameters',
    leap: 'big_leap',
    livesIn: 'Creative tech, brand, data-viz',
    firstStep: 'Make a tiny generative system for colour or layout in code.',
    jobDescription:
      'Designs systems, not artefacts — generative rules, parametric models, and code that produces design rather than fixed compositions. Works in the medium of parameters: type that responds, layouts that generate, brand systems that flex by rule.',
    coreSkills: [
      'Creative coding (JS, shaders, generative tools)',
      'Generative & parametric systems design',
      'Motion & animation',
      'Data visualisation',
      'Rule-based / mathematical design thinking',
    ],
    whatGoodLooks:
      'Thinks in systems and constraints rather than final frames; writes code as a design material; produces work that generates variation by design; comfortable where motion, generative art, and data-viz meet.',
    whenYouNeed:
      "Your brand or product needs design that scales and adapts by rule — bespoke, hand-made compositions can't keep up with the surface area.",
    pos: { x: 88, y: 46 },
  },
  {
    id: '05',
    name: 'Prompt Designer',
    feeder: 'UX writing & content',
    muscle: 'Shaping model responses',
    leap: 'short_hop',
    livesIn: 'Assistants, chat, content & support',
    firstStep: 'Write and test a system prompt for one persona.',
    jobDescription:
      "Shapes what a model says and how it says it — the system prompts, the persona, the guardrails, the voice. Designs the model's responses as a content surface, tuning for accuracy, tone, and consistency across millions of interactions.",
    coreSkills: [
      'UX & content writing',
      'System-prompt authoring & structure',
      'Persona & voice design',
      'Prompt testing & iteration against failure cases',
      'Tone, safety & guardrail design',
    ],
    whatGoodLooks:
      'Treats a system prompt as a designed artefact; can give a model a coherent, on-brand personality; tests and iterates against real failure cases; balances helpfulness, safety, and voice.',
    whenYouNeed:
      "Your AI product's voice is inconsistent or off-brand, and prompts are being written ad hoc by engineers rather than designed.",
    pos: { x: 64, y: 58 },
  },
  {
    id: '06',
    name: 'Context Engineer',
    feeder: 'Information architecture',
    muscle: 'Assembling context & memory',
    leap: 'big_leap',
    livesIn: 'Enterprise AI, search & agent platforms',
    firstStep: 'Build a small knowledge base and feed it to a model.',
    jobDescription:
      'Designs what the model knows and remembers — the retrieval, the knowledge base, the memory, the context window. Architects how information is structured, surfaced, and fed to the model so it answers from the right ground truth.',
    coreSkills: [
      'Information architecture',
      'Retrieval & RAG design (search, ranking)',
      'Knowledge-base structuring',
      'Memory & context-window design',
      'Taxonomy & data modelling',
    ],
    whatGoodLooks:
      'Thinks in retrieval and structure, not just screens; designs knowledge bases and memory as IA problems; understands what context to inject and when; bridges information architecture and AI plumbing.',
    whenYouNeed:
      "Your AI gives generic or wrong answers because it can't reach the right information — the bottleneck is context, not the model.",
    pos: { x: 34, y: 52 },
  },
  {
    id: '07',
    name: 'AI Product Strategist',
    feeder: 'Product & strategy',
    muscle: 'AI fluency & evaluation',
    leap: 'stretch',
    livesIn: 'Product leadership & AI startups',
    firstStep: 'Write an eval: 10 cases that define what good looks like.',
    jobDescription:
      "Decides what AI products are worth building and how to tell if they're working. Owns the AI roadmap, the bets, and the evaluation — the criteria, the test cases, the definition of “good enough to ship.”",
    coreSkills: [
      'Product strategy & roadmapping',
      'Eval design (test cases, success criteria)',
      'AI capability & limitation fluency',
      'Prioritisation & bet-making',
      'Outcome measurement',
    ],
    whatGoodLooks:
      'Has genuine AI fluency, not buzzwords; can write an eval that defines what good looks like; makes hard calls on what to build and what to kill; bridges strategy with the real capabilities and limits of models.',
    whenYouNeed:
      "You're making AI product bets on vibes — no shared definition of success, no evals, no clear line between a demo and a shippable product.",
    pos: { x: 12, y: 70 },
  },
  {
    id: '08',
    name: 'Responsible AI Designer',
    feeder: 'Accessibility & ethics',
    muscle: 'Trust, safety & alignment',
    leap: 'stretch',
    livesIn: 'Trust & safety, governance, frontier labs',
    firstStep: 'Red-team one feature: where could it harm someone?',
    jobDescription:
      'Designs for trust, safety, and alignment — the guardrails, the harm analysis, the governance. Red-teams features for where they could hurt someone, designs the safety surfaces, and holds the line on responsible deployment.',
    coreSkills: [
      'Accessibility & inclusive design',
      'Harm & ethics analysis',
      'Red-teaming & adversarial testing',
      'Trust & safety surface design',
      'AI governance & policy literacy',
    ],
    whatGoodLooks:
      'Brings rigour to harm and edge cases, not compliance theatre; red-teams their own work; designs trust and safety as product features; can hold an ethical line under shipping pressure.',
    whenYouNeed:
      "You're deploying AI at scale with no one owning where it could cause harm — safety is an afterthought bolted on before launch, not designed in.",
    pos: { x: 48, y: 78 },
  },
]

/* Connecting lines between nodes — a loose constellation, not every pair. */
const EDGES = [
  ['01', '02'],
  ['02', '03'],
  ['03', '04'],
  ['04', '05'],
  ['05', '06'],
  ['06', '01'],
  ['06', '07'],
  ['07', '08'],
  ['08', '05'],
  ['02', '06'],
]

/* ------------------------------------------------------------------ */
/*  Small presentational pieces                                        */
/* ------------------------------------------------------------------ */

function LeapPips({ leap, size = 7, gap = 5 }) {
  const meta = LEAP_META[leap]
  return (
    <span
      style={{ display: 'inline-flex', gap, alignItems: 'center' }}
      aria-label={meta.label}
    >
      {[0, 1, 2].map((i) => {
        const lit = i < meta.pips
        return (
          <span
            key={i}
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: lit ? meta.color : 'transparent',
              border: `1px solid ${lit ? meta.color : 'rgba(20,22,28,0.2)'}`,
              boxShadow: lit ? `0 0 8px ${meta.color}` : 'none',
              transition: 'all .3s',
            }}
          />
        )
      })}
    </span>
  )
}

function LeapBadge({ leap }) {
  const meta = LEAP_META[leap]
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '7px 14px',
        borderRadius: 999,
        border: `1px solid ${meta.color}`,
        background: `color-mix(in srgb, ${meta.color} 12%, transparent)`,
        color: meta.color,
        fontSize: 13,
        fontWeight: 500,
        letterSpacing: 0.2,
        boxShadow: `0 0 18px color-mix(in srgb, ${meta.color} 25%, transparent)`,
      }}
    >
      <LeapPips leap={leap} />
      {meta.label}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Constellation field                                               */
/* ------------------------------------------------------------------ */

function Constellation({ onOpen, activeId }) {
  const byId = (id) => ROLES.find((r) => r.id === id)

  // normalised pointer position within the field (0..1), plus an active gate
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const active = useMotionValue(0)
  const fieldRef = useRef(null)

  const handleMove = (e) => {
    const rect = fieldRef.current?.getBoundingClientRect()
    if (!rect) return
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
    active.set(1)
  }
  const handleLeave = () => {
    px.set(0.5)
    py.set(0.5)
    active.set(0)
  }

  return (
    <div
      ref={fieldRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1100,
        margin: '0 auto',
        aspectRatio: '16 / 10',
        minHeight: 420,
      }}
    >
      {/* connecting lines */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'visible',
          pointerEvents: 'none',
        }}
      >
        {EDGES.map(([a, b], i) => {
          const ra = byId(a)
          const rb = byId(b)
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={ra.pos.x}
              y1={ra.pos.y}
              x2={rb.pos.x}
              y2={rb.pos.y}
              stroke="rgba(20,22,28,0.16)"
              strokeWidth="0.18"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                delay: 0.6 + i * 0.08,
                duration: 0.9,
                ease: 'easeInOut',
              }}
            />
          )
        })}
      </svg>

      {/* nodes */}
      {ROLES.map((role, i) => (
        <Node
          key={role.id}
          role={role}
          index={i}
          dimmed={activeId && activeId !== role.id}
          onOpen={() => onOpen(role)}
          px={px}
          py={py}
          active={active}
        />
      ))}
    </div>
  )
}

function Node({ role, index, onOpen, dimmed, px, py, active }) {
  const meta = LEAP_META[role.leap]
  const fx = role.pos.x / 100
  const fy = role.pos.y / 100

  // proximity of the cursor to this node (1 = on it, 0 = far / inactive)
  const prox = useTransform([px, py, active], ([x, y, a]) => {
    const d = Math.hypot(x - fx, y - fy)
    return Math.max(0, 1 - d / 0.42) * a
  })

  // raw targets — tilt toward the cursor, lean (parallax) toward it near-by
  const spring = { stiffness: 160, damping: 18, mass: 0.4 }
  const rotateY = useSpring(
    useTransform([px, active], ([x, a]) => (x - fx) * 28 * a),
    spring,
  )
  const rotateX = useSpring(
    useTransform([py, active], ([y, a]) => -(y - fy) * 28 * a),
    spring,
  )
  const tx = useSpring(
    useTransform([px, prox], ([x, p]) => (x - fx) * 40 * p),
    spring,
  )
  const ty = useSpring(
    useTransform([py, prox], ([y, p]) => (y - fy) * 40 * p),
    spring,
  )
  const scale = useSpring(
    useTransform(prox, (p) => 1 + p * 0.13),
    spring,
  )
  const glow = useTransform(prox, (p) => 0.4 + p * 0.55)
  const z = useTransform(prox, (p) => (p > 0.35 ? 6 : 1))
  const cardShadow = useTransform(prox, (p) =>
    p > 0.2
      ? '0 22px 50px rgba(20,22,28,0.18), inset 0 1px 0 rgba(255,255,255,0.7)'
      : 'var(--glass-shadow)',
  )

  return (
    <div
      style={{
        position: 'absolute',
        left: `${role.pos.x}%`,
        top: `${role.pos.y}%`,
        transform: 'translate(-50%, -50%)',
        width: 'min(30vw, 210px)',
      }}
    >
      <motion.button
        onClick={onOpen}
        initial={{ opacity: 0 }}
        animate={{ opacity: dimmed ? 0.22 : 1 }}
        transition={{
          opacity: { delay: 0.3 + index * 0.07, duration: 0.6 },
        }}
        style={{
          display: 'block',
          width: '100%',
          cursor: 'pointer',
          border: 'none',
          background: 'transparent',
          padding: 0,
          rotateX,
          rotateY,
          x: tx,
          y: ty,
          scale,
          zIndex: z,
          transformPerspective: 800,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* entrance + ambient float layer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 0 }}
          animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { delay: 0.3 + index * 0.07, duration: 0.6 },
            scale: {
              delay: 0.3 + index * 0.07,
              duration: 0.6,
              ease: 'backOut',
            },
            y: {
              delay: 1 + index * 0.2,
              duration: 6 + (index % 3),
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          style={{ position: 'relative' }}
        >
          <motion.div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              padding: '14px 16px',
              borderRadius: 18,
              textAlign: 'left',
              background: 'var(--glass-grad)',
              border: '1px solid var(--glass-line)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              boxShadow: cardShadow,
            }}
            className="node-card"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
          <span
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 13,
              letterSpacing: 1,
              color: 'var(--accent)',
              fontWeight: 500,
            }}
          >
            {role.id}
          </span>
          <LeapPips leap={role.leap} size={6} gap={4} />
        </div>
        <span
          style={{
            fontSize: 16,
            fontWeight: 500,
            lineHeight: 1.2,
            color: 'var(--ink)',
          }}
        >
          {role.name}
        </span>
            <span style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>
              {meta.label}
            </span>
          </motion.div>
          {/* glow halo — brightens as the cursor nears */}
          <motion.div
            aria-hidden
            style={{
              position: 'absolute',
              inset: -18,
              borderRadius: 30,
              background: `radial-gradient(circle at 50% 40%, color-mix(in srgb, ${meta.color} 18%, transparent), transparent 70%)`,
              filter: 'blur(10px)',
              zIndex: -1,
              opacity: glow,
            }}
          />
        </motion.div>
      </motion.button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Role detail panel                                                 */
/* ------------------------------------------------------------------ */

function RoleDetail({ role, onClose }) {
  const meta = LEAP_META[role.leap]
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        background: 'var(--overlay)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className="scroll-thin"
        style={{
          position: 'relative',
          width: 'min(680px, 100%)',
          maxHeight: '86vh',
          overflowY: 'auto',
          borderRadius: 28,
          padding: 'clamp(24px, 4vw, 44px)',
          background: 'var(--panel-grad)',
          border: '1px solid var(--panel-border)',
          boxShadow: 'var(--panel-shadow)',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            width: 38,
            height: 38,
            borderRadius: '50%',
            border: '1px solid var(--glass-line)',
            background: 'var(--chip-fill)',
            color: 'var(--ink-soft)',
            cursor: 'pointer',
            fontSize: 18,
            lineHeight: 1,
          }}
        >
          ×
        </button>

        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 14,
            marginBottom: 6,
          }}
        >
          <span
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: 18,
              color: 'var(--accent)',
              fontWeight: 500,
              letterSpacing: 1,
            }}
          >
            {role.id}
          </span>
          <LeapBadge leap={role.leap} />
        </div>

        <h2
          style={{
            fontFamily: "'Newsreader', serif",
            fontSize: 'clamp(28px, 5vw, 40px)',
            fontWeight: 500,
            lineHeight: 1.05,
            margin: '6px 0 18px',
          }}
        >
          {role.name}
        </h2>

        {/* feeder → muscle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: 15,
            marginBottom: 22,
            color: 'var(--ink-soft)',
          }}
        >
          <span>{role.feeder}</span>
          <span style={{ color: 'var(--accent)', fontSize: 18 }}>→</span>
          <span style={{ color: 'var(--ink)' }}>{role.muscle}</span>
        </div>

        <p
          style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: 'var(--ink)',
            marginBottom: 28,
          }}
        >
          {role.jobDescription}
        </p>

        {/* core skills — glass chips */}
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              fontSize: 11.5,
              letterSpacing: 1.4,
              textTransform: 'uppercase',
              color: 'var(--ink-faint)',
              marginBottom: 12,
            }}
          >
            Core skills
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
            {role.coreSkills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05, duration: 0.4 }}
                style={{
                  fontSize: 13,
                  lineHeight: 1.3,
                  color: 'var(--ink-soft)',
                  padding: '7px 13px',
                  borderRadius: 999,
                  background: 'var(--chip-fill)',
                  border: '1px solid var(--glass-line)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>

        <Field label="What good looks like">{role.whatGoodLooks}</Field>
        <Field label="When your team needs it">{role.whenYouNeed}</Field>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
            marginTop: 8,
          }}
          className="detail-grid"
        >
          <MiniField label="Where it lives">{role.livesIn}</MiniField>
          <MiniField label="The leap">{meta.meaning}</MiniField>
        </div>

        <div
          style={{
            marginTop: 26,
            padding: '18px 20px',
            borderRadius: 18,
            background: 'rgba(255,122,61,0.08)',
            border: '1px solid rgba(255,122,61,0.25)',
          }}
        >
          <div
            style={{
              fontSize: 11.5,
              letterSpacing: 1.4,
              textTransform: 'uppercase',
              color: 'var(--accent-soft)',
              marginBottom: 6,
            }}
          >
            First step
          </div>
          <div style={{ fontSize: 15.5, color: 'var(--ink)' }}>
            {role.firstStep}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div
        style={{
          fontSize: 11.5,
          letterSpacing: 1.4,
          textTransform: 'uppercase',
          color: 'var(--ink-faint)',
          marginBottom: 7,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 15.5, lineHeight: 1.55, color: 'var(--ink-soft)' }}>
        {children}
      </div>
    </div>
  )
}

function MiniField({ label, children }) {
  return (
    <div
      style={{
        padding: '14px 16px',
        borderRadius: 16,
        background: 'var(--chip-fill)',
        border: '1px solid var(--glass-line)',
      }}
    >
      <div
        style={{
          fontSize: 11,
          letterSpacing: 1.3,
          textTransform: 'uppercase',
          color: 'var(--ink-faint)',
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--ink-soft)' }}>
        {children}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero                                                              */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
  }),
}

function Hero() {
  return (
    <header
      style={{
        position: 'relative',
        textAlign: 'center',
        padding: '110px 24px 40px',
        maxWidth: 900,
        margin: '0 auto',
      }}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0}
        style={{
          fontSize: 13,
          letterSpacing: 3,
          textTransform: 'uppercase',
          color: 'var(--ink-faint)',
          marginBottom: 26,
        }}
      >
        The Future of AI Design Roles
      </motion.div>

      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={1}
        style={{
          fontFamily: "'Newsreader', serif",
          fontSize: 'clamp(40px, 8vw, 86px)',
          fontWeight: 500,
          lineHeight: 1.02,
          letterSpacing: '-0.02em',
        }}
      >
        One craft.
        <br />
        <span
          style={{
            background: 'linear-gradient(100deg, var(--accent), var(--accent-soft))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Eight new shapes.
        </span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={2}
        style={{
          fontFamily: "'Newsreader', serif",
          fontStyle: 'italic',
          fontSize: 'clamp(18px, 2.6vw, 23px)',
          color: 'var(--ink-soft)',
          marginTop: 22,
        }}
      >
        Design is in adaptive radiation.
      </motion.p>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={3}
        style={{
          fontSize: 16.5,
          lineHeight: 1.6,
          color: 'var(--ink-soft)',
          maxWidth: 620,
          margin: '20px auto 0',
        }}
      >
        One craft is fanning out into many. As AI reshapes what designers do,
        eight new shapes are emerging — each an existing strength pointed at a
        new problem.
      </motion.p>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={4}
        style={{
          fontSize: 15,
          lineHeight: 1.6,
          color: 'var(--ink-faint)',
          maxWidth: 620,
          margin: '14px auto 0',
        }}
      >
        For leaders: this is a map of the shapes your design team is fanning out
        into. Tap a star to read the role.
      </motion.p>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  Legend band                                                       */
/* ------------------------------------------------------------------ */

function LegendBand() {
  const tiers = ['short_hop', 'stretch', 'big_leap']
  return (
    <Section
      eyebrow="The leap"
      title="How far is the jump?"
      intro="Every role is one existing strength plus one new muscle. The leap is how far that muscle is from where you stand today."
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 18,
          marginTop: 8,
        }}
      >
        {tiers.map((t) => {
          const meta = LEAP_META[t]
          return (
            <div
              key={t}
              style={{
                padding: '24px',
                borderRadius: 22,
                background: 'var(--glass-grad)',
                border: '1px solid var(--glass-line)',
                boxShadow: 'var(--glass-shadow)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                <LeapPips leap={t} size={9} gap={6} />
                <span
                  style={{ fontSize: 17, fontWeight: 500, color: meta.color }}
                >
                  {meta.label}
                </span>
              </div>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.55,
                  color: 'var(--ink-soft)',
                }}
              >
                {meta.meaning}
              </p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/*  Closing + attribution                                             */
/* ------------------------------------------------------------------ */

function Closing() {
  return (
    <Section
      eyebrow="How to read this for your team"
      title="We are not hiring eight people."
      intro="You're identifying which shapes your team is missing."
    >
      <div
        style={{
          fontSize: 17,
          lineHeight: 1.7,
          color: 'var(--ink-soft)',
          maxWidth: 680,
        }}
      >
        <p style={{ marginBottom: 16 }}>
          Every role on this map is the same move: one existing strength, pointed
          at one new muscle. None of them require starting from zero — they
          require pointing talent you already have at a problem that didn&rsquo;t
          exist two years ago.
        </p>
        <p>
          So read the constellation as a diagnostic, not a shopping list. Where
          does your quality leak today? Which star is dark? That&rsquo;s the
          shape your team is missing — and usually the person to grow into it is
          already on it.
        </p>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section wrapper with scroll reveal                                */
/* ------------------------------------------------------------------ */

function Section({ eyebrow, title, intro, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      style={{
        maxWidth: 1000,
        margin: '0 auto',
        padding: '70px 24px 0',
      }}
    >
      <div
        style={{
          fontSize: 12.5,
          letterSpacing: 2.4,
          textTransform: 'uppercase',
          color: 'var(--accent)',
          marginBottom: 14,
        }}
      >
        {eyebrow}
      </div>
      <h2
        style={{
          fontFamily: "'Newsreader', serif",
          fontSize: 'clamp(28px, 5vw, 44px)',
          fontWeight: 500,
          lineHeight: 1.08,
          marginBottom: 14,
        }}
      >
        {title}
      </h2>
      {intro && (
        <p
          style={{
            fontSize: 'clamp(17px, 2.4vw, 20px)',
            color: 'var(--ink-soft)',
            lineHeight: 1.5,
            maxWidth: 680,
            marginBottom: 28,
          }}
        >
          {intro}
        </p>
      )}
      {children}
    </motion.section>
  )
}

/* ------------------------------------------------------------------ */
/*  Background star-field                                             */
/* ------------------------------------------------------------------ */

function StarField() {
  // deterministic pseudo-random stars (no Math.random in render)
  const stars = []
  let seed = 7
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  for (let i = 0; i < 70; i++) {
    stars.push({
      x: rnd() * 100,
      y: rnd() * 100,
      r: rnd() * 1.3 + 0.4,
      o: rnd() * 0.22 + 0.05,
      d: rnd() * 4,
    })
  }
  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -2,
        background:
          'radial-gradient(120% 90% at 50% -10%, #ffffff 0%, var(--bg-1) 60%, #eef0f3 100%)',
      }}
    >
      {/* faint warm + cool tints, very subtle on white */}
      <div
        style={{
          position: 'absolute',
          top: '6%',
          left: '58%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,122,61,0.06), transparent 65%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '48%',
          left: '0%',
          width: 520,
          height: 520,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(120,140,180,0.07), transparent 65%)',
          filter: 'blur(40px)',
        }}
      />
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0 }}
      >
        {stars.map((s, i) => (
          <motion.circle
            key={i}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r}
            fill="#14161c"
            initial={{ opacity: s.o }}
            animate={{ opacity: [s.o, s.o * 0.3, s.o] }}
            transition={{
              duration: 3 + s.d,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  App                                                               */
/* ------------------------------------------------------------------ */

export default function App() {
  const [active, setActive] = useState(null)
  const fieldRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: fieldRef,
    offset: ['start end', 'end start'],
  })
  const drift = useTransform(scrollYProgress, [0, 1], [30, -30])

  return (
    <>
      <StarField />

      <Hero />

      <motion.div
        ref={fieldRef}
        style={{ y: drift, padding: '20px 24px 30px' }}
      >
        <Constellation onOpen={setActive} activeId={active?.id} />
      </motion.div>

      <LegendBand />
      <Closing />
      <div style={{ height: 120 }} />

      <AnimatePresence>
        {active && (
          <RoleDetail role={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
