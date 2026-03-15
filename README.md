# Research Report: Academic Paper Writer Agent

## Quick Summary

Research Lab designed the optimal **Academic Paper Writer Agent** - a system that converts research output into peer-review-ready academic papers. The specification covers IMRaD structure, AI agent documentation standards, citation formats, statistical rigor, abstract generation, figure/table standards, and peer review validation.

**Verdict:** Fully specified with 61 criteria, 7 validation tests, 5 quality gates, and 6 failure mode detectors.

---

## What The Specification Covers

### Core Capabilities

| Capability | Details |
|------------|---------|
| **IMRaD Structure** | Introduction, Methods, Results, Discussion templates |
| **AI Documentation** | Prompt documentation, model versions, parameters |
| **Citation Formats** | APA, IEEE, Chicago, BibTeX with style detection |
| **Statistical Rigor** | Effect sizes, CIs, proper notation, p-value rules |
| **Abstract Generation** | 200-300 word structured/unstructured formats |
| **Figure/Table Standards** | Numbering, captions, in-text references |
| **Peer Review Validation** | Pre-submission checklist with PASS/FAIL/WARN |

### Agent Architecture

```
INPUT: Research data + configuration
  |
  v
PHASE 1: STRUCTURE
  |-- Determine section order
  |-- Calculate word allocations
  |-- Generate outline
  |
  v
PHASE 2: CONTENT GENERATION
  |-- Abstract (draft last, place first)
  |-- Introduction (literature integration)
  |-- Methods (template population)
  |-- Results (statistical formatting)
  |-- Discussion (interpretation)
  |
  v
PHASE 3: FORMATTING
  |-- Apply citation style
  |-- Format figures/tables
  |-- Generate references
  |
  v
PHASE 4: VALIDATION
  |-- Run peer review checklist
  |-- Verify statistical notation
  |-- Check figure/table references
  |-- Validate word counts
  |
  v
OUTPUT: Formatted paper + validation report
```

---

## Key Design Decisions

### Methods Section for AI Research

The specification includes **emerging standards for documenting AI systems**:

```yaml
AI System Documentation:
  model: GPT-4o
  version: 2024-05-13
  provider: OpenAI
  prompts:
    system: "Full system prompt text"
    user_template: "User prompt with {placeholders}"
  parameters:
    temperature: 0.3
    max_tokens: 2048
    top_p: 0.9
    seed: 42
  reproducibility_notes:
    - Outputs non-deterministic
    - 10 independent runs performed
    - Variance: SD = 0.12
```

### Citation Style Detection

```
Is target journal specified?
  |-- YES --> Check journal Author Guidelines
  |-- NO --> Detect by field:
       +-- Social Sciences/Psychology --> APA
       +-- Engineering/CS/Physics --> IEEE
       +-- History/Humanities --> Chicago
       +-- Medicine --> AMA/Vancouver
       +-- LaTeX workflow --> BibTeX
```

### Statistical Reporting Rules

| Requirement | Rule |
|-------------|------|
| p-values | Report exact: p = .023 (not p < .05) |
| Effect sizes | ALWAYS report with p-values |
| Confidence intervals | ALWAYS for primary outcomes |
| Notation | M, SD, t, F, p, d, r, CI |
| Format | Spaces around = signs: M = 4.52 |

---

## Validation Tests Designed

### Unit Tests

| Test ID | Description |
|---------|-------------|
| U1 | Citation format conversion (APA, IEEE, Chicago) |
| U2 | Statistical notation formatting |
| U3 | Abstract generation (200-300 words) |
| U4 | AI system documentation completeness |

### Integration Tests

| Test ID | Description |
|---------|-------------|
| I1 | Full paper generation from research input |
| I2 | Style switching without content loss |
| I3 | Peer review validation with feedback |

### Quality Gates

| Gate | Trigger | Purpose |
|------|---------|---------|
| QG1 | Pre-generation | Structure validation |
| QG2 | Post-Results | Statistical reporting check |
| QG3 | Post-References | Citation integrity check |
| QG4 | Post-assembly | Figure/table reference check |
| QG5 | Pre-delivery | Final submission readiness |

---

## What Cannot Be Automated

### Human Judgment Required

| Task | Why Human |
|------|-----------|
| **Novelty assessment** | Is this contribution actually new? |
| **Claim calibration** | Do conclusions match evidence? |
| **Ethical evaluation** | Is this research appropriate? |
| **Peer review** | Substantive feedback requires expertise |
| **Literature synthesis** | Understanding connections requires insight |

### The Agent Cannot

1. **Detect true novelty** - Can check format, not contribution value
2. **Verify citations exist** - Can format, not validate claims
3. **Judge argument quality** - Can structure, not evaluate reasoning
4. **Replace peer review** - Can checklist, not provide expert feedback
5. **Guarantee acceptance** - Submission-ready ≠ accepted

---

## Implementation Files

| File | Purpose |
|------|---------|
| `ACADEMIC_PAPER_WRITER_AGENT_SPECIFICATION.md` | Full 911-line specification |
| `docs/AGENT_VALIDATION_TESTS.md` | Validation test suite |
| `tests/fixtures/sample_fixtures.ts` | Test data fixtures |

---

## Integration with Research Lab

This agent becomes the **11th agent** in the Research Lab stack:

```
CURRENT STACK (10 agents):
Director → Scientist → Skeptic → Historian → Experimenter →
Philosopher → Explainer → Artist → Archivist → Synthesiser

NEW STACK (11 agents):
...same 10 agents...
                           ↓
                  ┌────────┴────────┐
                  │   PUBLISHER     │  ← NEW
                  │   (Paper        │
                  │    Formatter)   │
                  └────────┬────────┘
                           ↓
              ┌────────────┴────────────┐
              │  README.md (blog)       │
              │  PAPER.md (academic)    │
              │  CITATION.bib           │
              └─────────────────────────┘
```

**Brain mapping:** Publisher = Broca's area (language production)

---

## Confidence Assessment

- ✅ **Supported:**
  - IMRaD structure requirements are standardized
  - Citation formats (APA, IEEE, Chicago) are well-documented
  - Statistical reporting standards exist
  - AI documentation standards are emerging (2024+)
  - Peer review criteria are consistent across journals

- ❓ **Unknown:**
  - How journals will handle AI-written papers
  - Whether disclosure requirements will standardize
  - Long-term impact on scholarly communication

---

## Next Steps

1. **Implement Publisher agent** in ResearchLab skill
2. **Test on existing research** (governance-physics output)
3. **Validate against submission** to arXiv
4. **Refine based on feedback**

---

## Sources

- APA 7th Edition Publication Manual
- IEEE Citation Reference
- Chicago Manual of Style 17th Edition
- COPE Guidelines on AI Authorship
- Journal-specific author guidelines (Nature, Science, ACM)

---

*Research Lab Cycle | 2026-03-15*

*MIT License © Andrew Hagan 2026*
