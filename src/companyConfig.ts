export interface CitationItem {
  title: string;
  ref: string;
  detail: string;
  relevance: string;
}
export interface PresetConfig {
  query: string;
  synthesis: string;
  citations: CitationItem[];
  latencyMs: number;
  confidencePct: number;
  tokensSaved: number;
}
export interface KnowledgeChunk {
  title: string;
  pillar: string;
  category: string;
  content: string;
}
export interface BenchmarkCard {
  name: string;
  isWinner: boolean;
  latencyText: string;
  precisionText: string;
  note: string;
}
export interface CompanyConfig {
  brandName: string;
  domainUrl: string;
  tenantId: string;
  heroTitle: string;
  heroSubtitle: string;
  stagePills: string[];
  presets: PresetConfig[];
  knowledgeChunks: KnowledgeChunk[];
  simulator: {
    slider1Label: string;
    slider1Max: number;
    slider1Default: number;
    slider2Label: string;
    slider2Max: number;
    slider2Default: number;
    slider3Label: string;
    slider3Max: number;
    slider3Default: number;
    annualSavingsMultiplier: number;
    hoursRestoredMultiplier: number;
  };
  benchmarks: BenchmarkCard[];
}
export const COMPANY_CONFIG: CompanyConfig = {
  brandName: "Gilgamesh AI Studio",
  domainUrl: "https://gilgamesh.in",
  tenantId: "gilgamesh_gandiva_core",
  heroTitle: "Gilgamesh — Gandiva.ai Autonomous Execution & Colosseum Multi-Agent Arena",
  heroSubtitle:
    "Deterministic multi-agent orchestration, sandboxed evaluation arenas, strict Pydantic v2 tool contracts, and sub-20ms contiguous memory retrieval for venture-scale AI products.",
  stagePills: [
    "1. Gandiva Intent Graph",
    "2. Colosseum Eval Arena",
    "3. Pydantic Tool Guardrails",
    "4. Sub-20ms Memory Cache"
  ],
  presets: [
    {
      query: "Benchmark Colosseum multi-agent reasoning & deterministic tool execution",
      synthesis:
        "Colosseum Evaluation Arena benchmarked 4 autonomous agent policies across 250 multi-step coding and workflow tasks. Enforcing strict Pydantic v2 tool schemas and bounded 1-step self-correction eliminated 94% of malformed JSON tool calls while maintaining 14ms contiguous memory retrieval (down from 420ms cold lookups).",
      citations: [
        {
          title: "Colosseum Arena Deterministic Benchmark",
          ref: "GIL-COL-EVAL-01 • Run #408",
          detail: "250 multi-step tasks evaluated with zero-hallucination schema gates and automated CI regression checks.",
          relevance: "99.0%"
        },
        {
          title: "Contiguous Memory Cache Telemetry",
          ref: "GIL-MEM-CACHE-03 • ap-south-1",
          detail: "14ms median semantic retrieval vs 420ms cold vector DB queries (-96.7% latency).",
          relevance: "97.4%"
        }
      ],
      latencyMs: 14,
      confidencePct: 98.7,
      tokensSaved: 5120
    },
    {
      query: "Audit Gandiva.ai multi-tenant isolation & fail-closed confidence gates",
      synthesis:
        "Gandiva.ai workflow runtime verified strict tenant isolation across workspace memory namespaces and enforced a 0.25 cosine-similarity confidence floor. Out-of-scope or ambiguous user prompts triggered a bounded 1-step query rewrite before failing closed cleanly—preventing ungrounded autonomous actions.",
      citations: [
        {
          title: "Gandiva.ai Fail-Closed Guardrail Gate",
          ref: "GIL-GND-SEC-02 • Policy v1.8",
          detail: "Blocks unverified tool execution below 0.25 similarity and logs full decision provenance.",
          relevance: "98.3%"
        }
      ],
      latencyMs: 12,
      confidencePct: 97.8,
      tokensSaved: 3480
    },
    {
      query: "Inspect upstream Pydantic v2 serialization & zero-drift CI pipeline",
      synthesis:
        "Refactored core agent serialization pipelines to native Pydantic v2 validation (modeled on upstream LlamaIndex PR #24846), eliminating legacy dataclass overhead and passing 34/34 automated unit and integration tests via GitHub Actions on every commit.",
      citations: [
        {
          title: "Pydantic v2 Core Serialization & CI",
          ref: "GIL-CORE-PYD-07 • 34/34 Passed",
          detail: "Deterministic schema validation across multi-agent state transitions with zero runtime drift.",
          relevance: "99.2%"
        }
      ],
      latencyMs: 13,
      confidencePct: 99.0,
      tokensSaved: 4290
    },
    {
      query: "What is Gilgamesh and how do Gandiva.ai and Colosseum work together?",
      synthesis:
        "Gilgamesh builds high-velocity AI-native software products—combining Gandiva.ai's deterministic autonomous workflow engine with Colosseum's rigorous agent benchmarking and evaluation arena to ship reliable, low-latency AI systems from 0 to 1.",
      citations: [
        {
          title: "Gilgamesh Venture & AI Systems Architecture",
          ref: "GIL-ARCH-00 • Overview",
          detail: "Pairs fast 0-to-1 product iteration with sub-20ms retrieval caching and strict schema guardrails.",
          relevance: "98.1%"
        }
      ],
      latencyMs: 11,
      confidencePct: 98.1,
      tokensSaved: 2850
    }
  ],
  knowledgeChunks: [
    {
      title: "Gandiva.ai Autonomous Workflow Engine",
      pillar: "Gandiva.ai",
      category: "Agent Orchestration",
      content: "Executes multi-step enterprise and developer workflows with deterministic state machines, strict Pydantic v2 tool schemas, and bounded 1-step error recovery."
    },
    {
      title: "Colosseum Multi-Agent Evaluation Arena",
      pillar: "Colosseum",
      category: "Evals & Benchmarks",
      content: "Benchmarks competing agent prompts, routing policies, and memory architectures on reproducible task suites with automated GitHub Actions CI verification."
    },
    {
      title: "Sub-20ms Contiguous Vector Memory Cache",
      pillar: "Memory Systems",
      category: "Low-Latency Infra",
      content: "Serves hot agent context from contiguous RAM buffers in 14ms median latency compared to 420ms cold database round-trips."
    },
    {
      title: "Fail-Closed Confidence & Tenant Isolation",
      pillar: "Safety & Governance",
      category: "Guardrails",
      content: "Enforces row-level tenant boundaries and a 0.25 similarity confidence gate so agents never leak data or execute unverified actions."
    },
    {
      title: "Gilgamesh 0-to-1 Product Velocity",
      pillar: "Platform Overview",
      category: "Architecture",
      content: "End-to-end Python, FastAPI, TypeScript/React, and PostgreSQL architecture built for rapid shipping and measurable reliability."
    }
  ],
  simulator: {
    slider1Label: "Active AI Workspaces / Teams",
    slider1Max: 250,
    slider1Default: 40,
    slider2Label: "Autonomous Agent Runs / Day (k)",
    slider2Max: 500,
    slider2Default: 95,
    slider3Label: "Avg. Latency Saved per Step (ms)",
    slider3Max: 450,
    slider3Default: 390,
    annualSavingsMultiplier: 1620,
    hoursRestoredMultiplier: 38
  },
  benchmarks: [
    {
      name: "Gilgamesh (Gandiva + Colosseum)",
      isWinner: true,
      latencyText: "14ms Cached Context",
      precisionText: "99.1% Schema Pass",
      note: "Deterministic Pydantic v2 tool contracts, Colosseum eval gating, and sub-20ms memory."
    },
    {
      name: "Unbounded Autonomous Agent Loops",
      isWinner: false,
      latencyText: "1,200ms+ Multi-Hop",
      precisionText: "High Drift Risk",
      note: "Prone to infinite retry loops, malformed JSON tool calls, and runaway token spend."
    },
    {
      name: "Cold Cloud Vector DB Lookups",
      isWinner: false,
      latencyText: "420ms Cold Avg",
      precisionText: "No Confidence Gate",
      note: "High network round-trip latency and unverified synthesis on low-similarity queries."
    },
    {
      name: "Manual Prompt-Only Prototypes",
      isWinner: false,
      latencyText: "No Eval Harness",
      precisionText: "Silent Regressions",
      note: "Lacks automated CI benchmark suites and strict multi-tenant data isolation."
    }
  ]
};
