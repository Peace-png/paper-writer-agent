# Academic Paper Writer Agent - Validation Tests
## EXPERIMENTER Role: Design Validation Tests
## Version 1.0.0 | 2026-03-15

---

## Overview

This document defines concrete tests to validate the Academic Paper Writer Agent against its specification. Tests are organized into Unit Tests, Integration Tests, Quality Gates, and Failure Modes.

---

## 1. UNIT TESTS

### Test U1: Citation Format Validation

**Purpose:** Verify citation formatting matches target style specifications.

**Input:**
```yaml
target_style: apa
citations:
  - type: journal
    authors: ["Smith, John A.", "Jones, Mary B."]
    year: 2024
    title: "Machine learning approaches to governance scaling"
    journal: "Journal of Computational Social Science"
    volume: 15
    issue: 3
    pages: "234-267"
    doi: "10.1007/s42001-024-00345-6"
  - type: book
    authors: ["Williams, Robert K."]
    year: 2023
    title: "Organizational dynamics: Theory and practice"
    publisher: "Academic Press"
    city: "New York"
```

**Expected Output (APA 7th):**
```
Smith, J. A., & Jones, M. B. (2024). Machine learning approaches to
  governance scaling. Journal of Computational Social Science, 15(3),
  234-267. https://doi.org/10.1007/s42001-024-00345-6

Williams, R. K. (2023). Organizational dynamics: Theory and practice.
  Academic Press.
```

**Success Criteria:**
- All author names formatted correctly (Last, F. M.)
- Ampersand between last two authors
- Year in parentheses after authors
- Title sentence case (APA) vs title case (IEEE)
- Journal title italicized
- Volume number italicized, issue in parentheses
- DOI as full URL with https://doi.org/

**Failure Criteria:**
- Incorrect capitalization
- Missing italics
- Wrong separator between authors (comma vs ampersand)
- DOI format incorrect
- Page range format wrong (135-145 vs 135--145)

---

### Test U2: Statistical Notation Validation

**Purpose:** Verify statistical reporting follows APA standards from Section 4.

**Input:**
```yaml
statistical_results:
  - test_type: t_test
    statistic_value: 2.45
    df: 154
    p_value: 0.015
    effect_size: 0.65
    effect_type: cohen_d
    ci_lower: 2.34
    ci_upper: 5.67
    group1_mean: 5.67
    group1_sd: 1.23
    group2_mean: 4.12
    group2_sd: 1.45
```

**Expected Output:**
```
An independent samples t-test revealed that participants in the
experimental condition (M = 5.67, SD = 1.23) scored significantly
higher than those in the control condition (M = 4.12, SD = 1.45),
t(154) = 2.45, p = .015, d = 0.65, 95% CI [2.34, 5.67].
```

**Success Criteria:**
- Spaces around equals signs: M = 5.67 (not M=5.67)
- p-value reported as p = .015 (not p = 0.015 or p < .05)
- Degrees of freedom in parentheses: t(154)
- Effect size reported with p-value
- 95% CI format: [lower, upper]
- Statistical symbols italicized (M, SD, t, p, d)

**Failure Criteria:**
- p = 0.015 (zero before decimal)
- p < .05 (should report exact unless < .001)
- Missing effect size
- CI not reported
- Symbols not italicized
- Wrong test name

---

### Test U3: Abstract Generation Validation

**Purpose:** Verify abstract follows word count and structure requirements from Section 5.

**Input:**
```yaml
abstract_config:
  type: structured
  word_limit: 300
research:
  title: "Scaling Laws in Organizational Communication Networks"
  domain: "Computational Social Science"
  questions:
    - "Does communication frequency scale as sqrt(N)?"
  methods_summary: "We analyzed communication logs from 50 organizations (N=10-1000 employees)"
  primary_result:
    finding: "Exponent k=0.52 with 95% CI [0.48, 0.56]"
    statistic: "BF > 10 favoring k=0.5"
  implications: "Supports governance physics framework predictions"
```

**Expected Output:**
```
ABSTRACT

Background: Organizational communication frequency may follow
predictable scaling laws analogous to physical systems, but empirical
validation remains limited.

Methods: We analyzed communication logs from 50 organizations ranging
from 10 to 1,000 employees, fitting power law models to communication
frequency data.

Results: Results indicated a scaling exponent of k = 0.52, 95% CI
[0.48, 0.56], with Bayes Factor > 10 favoring the theoretical k = 0.5
prediction over alternative values.

Conclusion: These findings support the governance physics framework
prediction that organizational communication scales as sqrt(N), with
implications for organizational design and capacity planning.

Keywords: organizational scaling; communication networks; governance;
power laws; computational social science
```

**Success Criteria:**
- Word count between 200-300 words
- All four sections present (Background, Methods, Results, Conclusion)
- At least one statistic in Results
- 4-6 keywords provided
- No citations in abstract
- No undefined abbreviations

**Failure Criteria:**
- Word count outside 200-300 range
- Missing section
- No statistics in Results
- Abbreviation not defined
- Citation present
- Sentences over 35 words

---

### Test U4: AI System Documentation Validation

**Purpose:** Verify AI/computational methods are documented per Section 2.2.

**Input:**
```yaml
ai_system:
  model: "GPT-4o"
  version: "2024-05-13"
  provider: "OpenAI"
  prompts:
    system: "You are a research assistant analyzing organizational data..."
    user_template: "Analyze the following communication log for {org_name}..."
  parameters:
    temperature: 0.3
    max_tokens: 2048
    top_p: 0.9
    frequency_penalty: 0.0
    presence_penalty: 0.0
    seed: 42
  runs: 10
  variance: "SD = 0.12 in classification accuracy"
```

**Expected Output:**
```
### AI System Documentation

**Model Specifications**
- Model: GPT-4o
- Version: 2024-05-13
- Provider: OpenAI
- API Version: v1/chat/completions
- Access Date: 2026-03-15

**Prompt Documentation**
[Full prompts included in Appendix A]

**Generation Parameters**
| Parameter | Value | Justification |
|-----------|-------|---------------|
| Temperature | 0.3 | Low temperature for consistent classification |
| Max Tokens | 2048 | Sufficient for full response |
| Top P | 0.9 | Standard nucleus sampling |
| Frequency Penalty | 0.0 | No repetition suppression needed |
| Presence Penalty | 0.0 | No topic diversity needed |
| Seed | 42 | Reproducibility requirement |

**Reproducibility Notes**
- Outputs are near-deterministic with seed set
- 10 independent runs were performed
- Variance across runs: SD = 0.12 in classification accuracy
```

**Success Criteria:**
- All model specs present
- Parameters in table format with justifications
- Prompt location noted (Appendix or inline)
- Reproducibility section included
- Access date provided

**Failure Criteria:**
- Missing model version
- No parameter justifications
- Prompts not documented
- No reproducibility notes
- Missing access date

---

## 2. INTEGRATION TESTS

### Test I1: Full Paper Generation from Research Input

**Purpose:** Validate complete paper generation pipeline from raw research data.

**Input:**
```yaml
academic_paper_writer_config:
  target:
    journal: "Computational Social Science"
    style: apa
    word_limit: 8000
    structured_abstract: true

  research:
    title: "Communication Scaling in Organizations: A Multi-Site Analysis"
    domain: "Computational Social Science"
    questions:
      - "Does communication frequency scale as sqrt(N)?"
      - "Is the scaling exponent stable across organizational types?"
    hypotheses:
      - "H1: Lambda scales as N^0.5 with k in [0.45, 0.55]"

  ai_system:
    model: "GPT-4o"
    version: "2024-05-13"
    provider: "OpenAI"
    prompts:
      system: "[Full system prompt...]"
      user_template: "[Template...]"
    parameters:
      temperature: 0.3
      max_tokens: 2048
      top_p: 0.9
      seed: 42

  data:
    sources:
      - "Enron email corpus (https://www.cs.cmu.edu/~enron/)"
      - "Slack exports from 12 tech companies"
    sample_size: 25000
    collection_date: "2025-06-15"
    preprocessing:
      - "Removed automated messages"
      - "Aggregated by sender-recipient pairs"
      - "Filtered to active employees"

  analysis:
    methods:
      - "Power law fitting via maximum likelihood"
      - "Bayesian model comparison"
    software: "R 4.3.1"
    code_repository: "https://github.com/example/scaling-analysis"

  results:
    primary:
      - description: "Exponent estimate"
        statistic: "k = 0.52"
        ci: "95% CI [0.48, 0.56]"
        p_value: "BF > 10"
    secondary:
      - description: "R-squared"
        value: "0.78"
    figures:
      - id: 1
        type: scatter
        description: "Communication frequency vs organization size"
    tables:
      - id: 1
        type: descriptive
        description: "Summary statistics by organization type"
```

**Expected Output:**
- Complete IMRaD paper with all sections
- APA-formatted references
- Figure/table captions
- AI documentation in methods
- Validation report

**Success Criteria:**
- All 4 IMRaD sections present and complete
- Introduction contains: background, literature, gap, questions, objectives
- Methods contains: design, data, analysis, AI documentation
- Results contains: descriptive stats, primary outcomes, figure references
- Discussion contains: summary, interpretation, limitations, future work
- Word count within 10% of limit
- All citations have reference entries
- All references cited in text
- All figures/tables mentioned in text

**Failure Criteria:**
- Missing required section
- Word count off by >15%
- Orphan citations (in-text but no reference)
- Orphan references (not cited)
- Unreferenced figures/tables
- Methods insufficient for replication
- Results contain interpretation

---

### Test I2: Citation Style Switching

**Purpose:** Verify agent correctly switches between citation styles.

**Input:**
```yaml
target_styles: [apa, ieee, chicago]
same_citations:
  - type: journal
    authors: ["Smith, John", "Jones, Mary", "Williams, Robert"]
    year: 2024
    title: "Governance scaling laws"
    journal: "Journal of Organizations"
    volume: 15
    pages: "234-267"
```

**Expected Output:**

APA:
```
In-text: (Smith, Jones, & Williams, 2024) or Smith, Jones, and Williams (2024)
Reference: Smith, J., Jones, M., & Williams, R. (2024). Governance
  scaling laws. Journal of Organizations, 15, 234-267.
```

IEEE:
```
In-text: [1]
Reference: [1] J. Smith, M. Jones, and R. Williams, "Governance
  scaling laws," J. Organizations, vol. 15, pp. 234-267, 2024.
```

Chicago:
```
In-text: (Smith, Jones, and Williams 2024)
Reference: Smith, John, Mary Jones, and Robert Williams. 2024.
  "Governance Scaling Laws." Journal of Organizations 15:234-67.
```

**Success Criteria:**
- All three styles correctly formatted
- In-text format matches style
- Reference list format matches style
- Capitalization rules followed
- Page range format correct per style

**Failure Criteria:**
- Style mixing (APA in-text with IEEE references)
- Wrong capitalization
- Wrong page format (234-267 vs 234-67 vs 234--267)
- Author name format wrong

---

### Test I3: Peer Review Criteria Validation

**Purpose:** Verify agent validates against peer review checklist from Section 7.

**Input:**
```yaml
generated_paper:
  introduction:
    has_gap_statement: true
    has_research_questions: true
  methods:
    replication_detail: "high"
    sample_justification: true
  results:
    statistics_reported: true
    figures_referenced: true
  discussion:
    has_limitations: true
    conclusions_aligned: true
  formatting:
    word_count: 7500
    citation_style_correct: true
```

**Expected Output:**
```yaml
validation_report:
  originality:
    - Novel contribution stated: PASS
    - Gap in literature identified: PASS
    - Distinction from prior work clear: PASS

  methodology:
    - Methods sufficiently detailed: PASS
    - Sample size justified: PASS
    - Statistical analyses appropriate: PASS
    - Assumptions checked: WARN (assumption tests not mentioned)

  results:
    - Findings clearly presented: PASS
    - Statistics properly reported: PASS
    - All figures/tables referenced: PASS
    - Negative findings included: FAIL (no negative results mentioned)

  discussion:
    - Interpretation grounded in results: PASS
    - Limitations acknowledged: PASS
    - Conclusions match findings: PASS
    - Implications discussed: PASS

  overall_status: NEEDS_REVISION
  critical_issues:
    - "No negative/null findings reported in Results section"
  warnings:
    - "Statistical assumption tests not explicitly mentioned"
```

**Success Criteria:**
- All checklist items evaluated
- PASS/FAIL/WARN status for each
- Critical issues clearly identified
- Overall status accurate

**Failure Criteria:**
- Checklist items skipped
- False PASS (incorrect validation)
- Missing critical issues
- No actionable feedback

---

## 3. QUALITY GATES

### Gate QG1: Pre-Output Structure Gate

**Trigger:** Before content generation begins

**Checks:**
1. All required input fields present
2. Target style recognized (apa/ieee/chicago/etc.)
3. Word limit allocated to sections appropriately
4. Research questions identifiable
5. At least one data source provided

**Pass Criteria:**
- All checks return true
- Word allocation: Abstract 3-4%, Intro 20-25%, Methods 25-30%, Results 25-30%, Discussion 15-20%

**Block Criteria:**
- Missing required field
- Unrecognized style
- No research questions
- No data sources

---

### Gate QG2: Statistical Reporting Gate

**Trigger:** After Results section generated

**Checks:**
1. All p-values have effect sizes
2. All primary outcomes have CIs
3. Test names specified
4. Degrees of freedom reported
5. No p = .000 (must be p < .001)

**Pass Criteria:**
- All checks return true
- Statistical paragraph readable

**Block Criteria:**
- Missing effect size
- Missing CI on primary outcome
- p = .000 present
- Test not named

---

### Gate QG3: Citation Integrity Gate

**Trigger:** After References section generated

**Checks:**
1. All in-text citations have reference entries
2. All reference entries are cited in text
3. DOI format valid (if present)
4. Author names consistent format
5. Years present for all entries

**Pass Criteria:**
- Citation-reference mismatch count = 0
- All entries complete

**Block Criteria:**
- Orphan citations or references
- Missing years
- Invalid DOI format

---

### Gate QG4: Figure/Table Reference Gate

**Trigger:** After full paper assembled

**Checks:**
1. Every figure mentioned in text before it appears
2. Every table mentioned in text before it appears
3. Figure captions below figures
4. Table captions above tables
5. Sequential numbering

**Pass Criteria:**
- All figures/tables referenced
- Correct caption placement
- Sequential numbering

**Block Criteria:**
- Unreferenced figure or table
- Reference after appearance
- Non-sequential numbering

---

### Gate QG5: Final Submission Readiness Gate

**Trigger:** Before output delivery

**Checks:**
1. Word count within limit
2. All IMRaD sections present
3. Peer review checklist passed
4. No critical issues from validation
5. Abstract word count correct
6. Keywords present

**Pass Criteria:**
- All checks true
- Zero critical issues
- Ready for submission

**Block Criteria:**
- Word count exceeded
- Missing section
- Critical issues unaddressed
- Abstract too long/short

---

## 4. FAILURE MODES

### Failure Mode FM1: Citation Style Bleed

**Description:** Agent mixes elements from different citation styles.

**Detection:**
- In-text citations don't match reference style
- APA author format in IEEE references
- IEEE numbering in APA paper
- Wrong page range format for style

**Example Failure:**
```
In-text: (Smith et al., 2024)  <-- APA style
Reference: [1] J. Smith et al., 2024.  <-- IEEE attempt, wrong format
```

**Prevention:**
- Style context injected before each citation operation
- Post-generation style verification pass
- Explicit style field in every citation object

---

### Failure Mode FM2: Statistical Hallucination

**Description:** Agent generates plausible-looking but fabricated statistics.

**Detection:**
- Statistics not present in input appear in output
- p-values that don't match reported test statistics
- Effect sizes inconsistent with means/SDs
- CIs that don't contain point estimate

**Example Failure:**
```
Input: means = [5.67, 4.12], SDs = [1.23, 1.45]
Output: t(78) = 4.89, p < .001, d = 1.10
Actual calculation: t(78) should be approximately 4.89
But if output says d = 1.10 and CI [0.62, 1.58], these should
be mathematically consistent
```

**Prevention:**
- Statistical validation pass
- Cross-check p-value against t-statistic
- Verify CI contains point estimate
- Flag any statistic not in input

---

### Failure Mode FM3: Structure Violation

**Description:** Agent generates content in wrong section or missing required elements.

**Detection:**
- Interpretation in Results section
- Results in Discussion section
- Missing research gap in Introduction
- Methods insufficient for replication

**Example Failure:**
```
[In Results section]
"The finding that k = 0.52 supports the governance physics
framework, suggesting that organizations should restructure
their communication channels..."  <-- This is interpretation!
```

**Prevention:**
- Section-specific content rules
- "Results contains interpretation" check
- Required element checklist per section
- Template adherence validation

---

### Failure Mode FM4: Reference-Text Mismatch

**Description:** In-text citations don't match reference list entries.

**Detection:**
- "Smith (2024)" in text but no Smith 2024 in references
- "Smith et al." but only two authors
- Year mismatch between text and reference
- Author name inconsistency

**Example Failure:**
```
In-text: "As demonstrated by Johnson and colleagues (2024)..."
Reference: Johnson, K., & Smith, M. (2023). ...  <-- Wrong year, wrong co-author
```

**Prevention:**
- Bidirectional citation check
- Author name canonicalization
- Year verification
- Reference lookup before in-text insertion

---

### Failure Mode FM5: Word Count Violation

**Description:** Generated paper exceeds or falls short of word limit.

**Detection:**
- Total word count > 110% of limit
- Total word count < 80% of limit
- Section disproportionately long/short
- Abstract outside 200-300 words

**Example Failure:**
```
Word limit: 8000
Generated: 11,500  <-- 44% over limit
Abstract: 450 words  <-- Exceeds 300 max
Methods section: 60% of paper  <-- Should be 25-30%
```

**Prevention:**
- Section word allocation enforcement
- Running word count during generation
- Truncation/condensation pass if over
- Expansion prompts if under

---

### Failure Mode FM6: AI Documentation Incompleteness

**Description:** AI system documentation missing required elements.

**Detection:**
- Model name but no version
- Parameters but no justifications
- Prompts not documented
- No reproducibility notes
- Missing access date

**Example Failure:**
```
"We used GPT-4 to analyze the data."  <-- Insufficient!

Should include:
- Model: GPT-4o
- Version: 2024-05-13
- Temperature: 0.3
- Full prompts
- Access date
```

**Prevention:**
- AI documentation template enforcement
- Required field checklist
- Automatic date injection
- Prompt length check for appendix decision

---

## 5. TEST EXECUTION MATRIX

| Test ID | Type | Priority | Estimated Time | Dependencies |
|---------|------|----------|----------------|--------------|
| U1 | Unit | High | 5 min | None |
| U2 | Unit | High | 5 min | None |
| U3 | Unit | High | 5 min | None |
| U4 | Unit | Medium | 5 min | None |
| I1 | Integration | Critical | 30 min | U1-U4 |
| I2 | Integration | High | 15 min | U1 |
| I3 | Integration | Critical | 15 min | I1 |
| QG1-QG5 | Gate | Critical | Real-time | I1 |
| FM1-FM6 | Detection | Medium | N/A | All |

---

## 6. TEST DATA REQUIREMENTS

### Minimal Test Dataset

For rapid validation, prepare:

1. **Citation test set:** 10 citations in various formats
2. **Statistics test set:** 5 statistical results with all parameters
3. **Abstract test set:** 3 research summaries for abstract generation
4. **Full paper test set:** 1 complete research input for integration test

### Quality Test Dataset

For comprehensive validation:

1. **Citation test set:** 50 citations across all supported styles
2. **Statistics test set:** 20 results across test types (t, F, r, chi-square, etc.)
3. **Domain variations:** Social science, computer science, humanities papers
4. **Edge cases:** Very long author lists, missing DOIs, AI sources

---

## 7. AUTOMATED TEST SUITE STRUCTURE

```
tests/
  unit/
    test_citation_apa.py
    test_citation_ieee.py
    test_citation_chicago.py
    test_statistical_notation.py
    test_abstract_generation.py
    test_ai_documentation.py

  integration/
    test_full_paper_generation.py
    test_style_switching.py
    test_peer_review_validation.py

  gates/
    test_structure_gate.py
    test_statistics_gate.py
    test_citation_gate.py
    test_reference_gate.py
    test_submission_gate.py

  failure_modes/
    test_citation_bleed.py
    test_statistical_hallucination.py
    test_structure_violation.py
    test_reference_mismatch.py
    test_word_count_violation.py
    test_ai_doc_incompleteness.py

  fixtures/
    sample_citations.yaml
    sample_statistics.yaml
    sample_research_input.yaml
    sample_full_paper.yaml
```

---

## 8. CONTINUOUS VALIDATION PROTOCOL

### Pre-Release Testing
1. Run all unit tests (must pass 100%)
2. Run all integration tests (must pass 100%)
3. Run failure mode detection (must detect all seeded failures)
4. Run quality gates on 10 sample papers (must pass all gates)

### Regression Testing
- On each code change: Run unit tests
- On template changes: Run integration test I1
- On citation logic changes: Run I2
- On validation logic changes: Run I3

### Monitoring in Production
- Log all gate failures with context
- Track citation style distribution
- Monitor word count distribution
- Alert on statistical validation failures

---

**End of Validation Test Specification**
