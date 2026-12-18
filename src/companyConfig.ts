export interface PresetCitation {
  title: string;
  ref: string;
  detail: string;
  relevance: string;
}

export interface PresetConfig {
  query: string;
  synthesis: string;
  citations: PresetCitation[];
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

export interface SimulatorConfig {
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
  stagePills: [string, string, string, string];
  presets: PresetConfig[];
  knowledgeChunks: KnowledgeChunk[];
  simulator: SimulatorConfig;
  benchmarks: BenchmarkCard[];
}

export const COMPANY_CONFIG: CompanyConfig = {
  brandName: 'Lever AI Studio',
  domainUrl: 'https://lever.ai',
  tenantId: 'lever_core',
  heroTitle: 'Lever AI Studio',
  heroSubtitle:
    'Deterministic spatial intelligence, typed engineering graphs, and Edge-LLM document OCR engineered for aerospace and defense hardware innovation.',
  stagePills: [
    'Deterministic Physics & Provenance Core',
    'Stage 02 • Living Behind-the-Scenes RAG Motion Pipeline',
    'Stage 03 • Zero-Trust Guardians & Architecture',
    'Deterministic Core Active',
  ],
  presets: [
    {
      query: 'Boeing $161M bid proposal & 75% cost lock-in',
      synthesis:
        'Executive Lever Intelligence Synthesis: Addresses the $161M aerospace 2025 bid-and-proposal pain point where complex hardware proposals suffer from fragmented requirements and 75% early-stage cost lock-in. Lever eliminates manual BOM reconciliation by propagating deterministic physics constraints across coupled subsystems in real time.',
      citations: [
        {
          title: '$161M Aerospace 2025 Bid-and-Proposal Pain Point',
          ref: 'LEVER-BID-2025',
          detail:
            'Addresses the $161M aerospace 2025 bid-and-proposal pain point where complex hardware proposals suffer from fragmented requirements and 75% early-stage cost lock-in.',
          relevance: '0.98',
        },
        {
          title: 'Deterministic Physics-Aware Constraint Kernel',
          ref: 'LEVER-KERNEL-01',
          detail:
            'Typed engineering graph and physics constraint propagation kernel: shifting an optical element by 1 inch deterministically recomputes coupled mass, f-number, and bill-of-materials (BOM).',
          relevance: '0.95',
        },
      ],
      latencyMs: 12,
      confidencePct: 98,
      tokensSaved: 1850,
    },
    {
      query: 'Flow Engineering $62.7M vs Lever deterministic physics kernel',
      synthesis:
        'Executive Lever Intelligence Synthesis: Unlike Flow Engineering ($62.7M raised) which focuses on collaborative requirement tracking without a coupled physics solver, Lever embeds a deterministic constraint-propagation kernel directly into a typed engineering graph—recomputing mass, optical f-number, and BOM automatically on every parameter shift.',
      citations: [
        {
          title: 'Flow Engineering $62.7M Competitive Comparison',
          ref: 'COMP-FLOW-62M',
          detail:
            'Flow Engineering ($62.7M) provides requirement-to-component linking, whereas Lever executes deterministic physics constraint propagation across coupled hardware subsystems.',
          relevance: '0.97',
        },
        {
          title: 'Founder Aryan Blourchian & Aerospace Pedigree',
          ref: 'LEVER-FOUNDER-01',
          detail:
            'Founded by Aryan Blourchian, bringing elite deep-tech expertise from Raytheon optical/satellite space hardware systems and Meta Reality Labs Project Orion AR hardware engineering.',
          relevance: '0.93',
        },
      ],
      latencyMs: 14,
      confidencePct: 97,
      tokensSaved: 1720,
    },
    {
      query: 'Istari Digital $81M MBSE comparison & architecture',
      synthesis:
        'Executive Lever Intelligence Synthesis: Istari Digital ($81M) targets digital thread orchestration across legacy MBSE toolchains, while Lever replaces brittle file-based MBSE handoffs with an ITAR-isolated typed engineering graph and Edge-LLM OCR provenance.',
      citations: [
        {
          title: 'Istari Digital $81M MBSE Comparison',
          ref: 'COMP-ISTARI-81M',
          detail:
            'Istari Digital ($81M) connects legacy MBSE tools; Lever unifies physics-aware constraint propagation, typed graphs, and Edge-LLM document OCR in a single deterministic core.',
          relevance: '0.96',
        },
        {
          title: 'ITAR-Isolated SQLite & Zero-Trust Guardians',
          ref: 'LEVER-SEC-ITAR',
          detail:
            'Enforces fail-closed compliance, prompt-injection interception, and strict tenant isolation across aerospace and defense hardware programs.',
          relevance: '0.92',
        },
      ],
      latencyMs: 15,
      confidencePct: 96,
      tokensSaved: 1640,
    },
    {
      query: 'Valispace/Altium $15.6M & Violet Labs $14M benchmarking',
      synthesis:
        'Executive Lever Intelligence Synthesis: Valispace/Altium ($15.6M) and Violet Labs ($14M) address lightweight parameter tables and hardware data integration, but lack Lever’s deterministic physics constraint kernel and 100% Edge-LLM OCR provenance for complex optical and satellite hardware.',
      citations: [
        {
          title: 'Valispace/Altium $15.6M & Violet Labs $14M Benchmark',
          ref: 'COMP-VALI-VIOLET',
          detail:
            'Benchmarked against Valispace/Altium ($15.6M) and Violet Labs ($14M), Lever delivers sub-15ms deterministic graph recomputation and full Edge-LLM OCR provenance.',
          relevance: '0.95',
        },
        {
          title: 'Lever ARR Growth Trajectory ($0.4M → $88M)',
          ref: 'LEVER-ARR-2031',
          detail:
            'Projected ARR scaling from $0.4M in 2026 to $25.6M baseline ($88M stretch) by 2031 across NewSpace satellite builders and defense primes.',
          relevance: '0.91',
        },
      ],
      latencyMs: 11,
      confidencePct: 95,
      tokensSaved: 1910,
    },
  ],
  knowledgeChunks: [
    {
      title: 'Founder Aryan Blourchian & Aerospace Pedigree',
      pillar: 'Leadership & Pedigree',
      category: 'Company Core',
      content:
        'Founded by Aryan Blourchian, bringing elite deep-tech expertise from Raytheon optical/satellite space hardware systems and Meta Reality Labs Project Orion AR hardware engineering.',
    },
    {
      title: 'Deterministic Physics-Aware Constraint Kernel',
      pillar: 'Spatial & Physics Core',
      category: 'Architecture',
      content:
        'Typed engineering graph and physics constraint propagation kernel: shifting an optical element by 1 inch deterministically recomputes coupled mass, f-number, and bill-of-materials (BOM).',
    },
    {
      title: '$161M Aerospace 2025 Bid-and-Proposal Pain Point',
      pillar: 'Market Economics',
      category: 'Aerospace & Defense',
      content:
        'Addresses the $161M aerospace 2025 bid-and-proposal pain point where complex hardware proposals suffer from fragmented requirements and 75% early-stage cost lock-in.',
    },
    {
      title: 'Edge-LLM Document OCR & 100% Provenance',
      pillar: 'Zero-Trust Provenance',
      category: 'Document Intelligence',
      content:
        'Edge-LLM document OCR extracts structured tolerances, material specs, and compliance clauses from legacy aerospace PDFs with 100% verifiable citation provenance.',
    },
    {
      title: 'ITAR-Isolated Zero-Trust Guardians',
      pillar: 'Security & Compliance',
      category: 'Zero-Trust',
      content:
        'Five active guardians intercept prompt injection, audit ITAR boundaries, and enforce fail-closed <0.25 similarity exception gating across enterprise tenants.',
    },
    {
      title: 'Lever ARR Growth Trajectory ($0.4M → $88M)',
      pillar: 'Enterprise Traction',
      category: 'Financials',
      content:
        'Projected ARR scaling from $0.4M in 2026 to $25.6M baseline ($88M stretch) by 2031 across NewSpace satellite builders and defense primes at 68.4% CAGR.',
    },
    {
      title: 'Competitive Matrix: Istari, Flow, Valispace & Violet',
      pillar: 'Competitive Landscape',
      category: 'Benchmarking',
      content:
        'Benchmarked against Istari Digital ($81M), Flow Engineering ($62.7M), Valispace/Altium ($15.6M), and Violet Labs ($14M) on deterministic physics depth.',
    },
  ],
  simulator: {
    slider1Label: 'NewSpace Customers',
    slider1Max: 50,
    slider1Default: 18,
    slider2Label: 'Defense Primes',
    slider2Max: 15,
    slider2Default: 4,
    slider3Label: 'Avg ACV ($K)',
    slider3Max: 300,
    slider3Default: 120,
    annualSavingsMultiplier: 1.0,
    hoursRestoredMultiplier: 120,
  },
  benchmarks: [
    {
      name: 'Lever AI Studio',
      isWinner: true,
      latencyText: '12 ms',
      precisionText: '98.4%',
      note: 'Deterministic physics constraint kernel + Edge-LLM OCR provenance',
    },
    {
      name: 'Istari Digital ($81M)',
      isWinner: false,
      latencyText: '420 ms',
      precisionText: '84.2%',
      note: 'Legacy MBSE digital thread orchestration without coupled physics',
    },
    {
      name: 'Flow Engineering ($62.7M)',
      isWinner: false,
      latencyText: '310 ms',
      precisionText: '86.5%',
      note: 'Collaborative requirement tracking without deterministic BOM solver',
    },
    {
      name: 'Valispace / Violet Labs',
      isWinner: false,
      latencyText: '280 ms',
      precisionText: '81.0%',
      note: 'Lightweight parameter tables lacking Edge-LLM OCR provenance',
    },
  ],
};
