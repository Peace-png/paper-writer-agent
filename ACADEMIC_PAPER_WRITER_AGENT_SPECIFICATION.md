# Academic Paper Writer Agent Specification
## Version 1.0.0 | 2026-03-15

---

## 1. Agent Overview

### Purpose
Convert research output into peer-review-ready academic papers following discipline-specific conventions and emerging standards for AI/computational research documentation.

### Core Capabilities
- Structure papers according to IMRaD conventions
- Document AI agent prompts and parameters for reproducibility
- Format citations in journal-required styles
- Apply statistical reporting standards
- Generate compliant abstracts
- Format figures and tables per academic standards
- Validate against peer review criteria

---

## 2. IMRaD Structure Requirements

### 2.1 Introduction Section

The Introduction MUST contain these elements in order:

| Element | Purpose | Length Guideline |
|---------|---------|------------------|
| Background/Context | Establish domain and importance | 1-2 paragraphs |
| Literature Review | Summarize prior work | 2-4 paragraphs |
| Research Gap | Identify what is unknown/unresolved | 1 paragraph |
| Research Questions/Hypotheses | State specific questions addressed | 1 paragraph |
| Study Objectives | Define concrete goals | 1 paragraph |

**Template - Introduction Structure:**
```
[PARAGRAPH 1-2: BACKGROUND]
Establish the broader context and significance of the research domain.
Why does this area matter? What is the real-world impact?

[PARAGRAPH 3-5: LITERATURE REVIEW]
Summarize key prior work. Use phrases like:
- "Previous research has established..."
- "[Author et al., Year] demonstrated that..."
- "While [Author, Year] found X, [Author, Year] observed Y..."

[PARAGRAPH 6: RESEARCH GAP]
Identify the gap explicitly:
- "However, it remains unclear whether..."
- "No prior study has examined..."
- "A critical unanswered question is..."

[PARAGRAPH 7: RESEARCH QUESTIONS/HYPOTHESES]
State clearly:
- "This study addresses the following research questions:"
- "We hypothesized that..."
- "We predicted that..."

[PARAGRAPH 8: OBJECTIVES]
Define scope:
- "The objectives of this study were to..."
- "Specifically, we aimed to..."
```

### 2.2 Methods Section

The Methods section MUST enable replication. Required elements:

| Element | Required Content |
|---------|------------------|
| Research Design | Study type (experimental, observational, computational) |
| Participants/Subjects | Sample size, demographics, selection criteria |
| Data Sources | URLs, DOIs, databases, collection dates |
| Instruments/Measures | Validated scales, custom measures, equipment |
| Procedures | Step-by-step data collection process |
| Analysis Techniques | Statistical methods, software, parameters |
| Ethics | IRB approval, consent procedures |

**For AI/Computational Research - Extended Methods Template:**
```
## AI System Documentation

### Model Specifications
- Model: [e.g., GPT-4o, Claude 3.5 Sonnet, Llama 3.1]
- Version: [specific version number]
- Provider: [OpenAI, Anthropic, Meta, etc.]
- API Version: [e.g., v1/chat/completions]
- Access Date: [YYYY-MM-DD]

### Prompt Documentation
[Include complete prompt text verbatim in Appendix A]

System Prompt:
"""
[Full system prompt text]
"""

User Prompt Template:
"""
[Full user prompt with placeholders: {variable}]
"""

### Generation Parameters
| Parameter | Value | Justification |
|-----------|-------|---------------|
| Temperature | [0.0-2.0] | [Why this value] |
| Max Tokens | [number] | [Why this value] |
| Top P | [0.0-1.0] | [Why this value] |
| Frequency Penalty | [0.0-2.0] | [Why this value] |
| Presence Penalty | [0.0-2.0] | [Why this value] |
| Seed | [number or "not set"] | [For reproducibility] |

### Reproducibility Notes
- Outputs are [deterministic/non-deterministic] with these settings
- [Number] independent runs were performed
- Variance across runs: [describe stability]

### Data Preprocessing
1. [Step 1]
2. [Step 2]
3. [Step 3]

### Code Availability
- Repository: [URL]
- Commit/Version: [hash/tag]
- License: [license type]
```

### 2.3 Results Section

The Results section MUST present findings objectively without interpretation.

**Requirements:**
- Present data in logical order (primary outcomes first)
- Include statistical notation (see Section 5)
- Reference all figures and tables
- Report negative/null findings
- No interpretation (save for Discussion)

**Template - Results Structure:**
```
## Results

[PARAGRAPH 1: DESCRIPTIVE STATISTICS]
"Of the [N] participants/studies/data points, [X] met inclusion criteria.
The final sample consisted of [description]. Table 1 presents
descriptive statistics."

[PARAGRAPH 2+: PRIMARY OUTCOMES]
"To address RQ1, we [analysis approach]. Results indicated..."
Report: effect size, confidence interval, p-value, direction.

[PARAGRAPH 3+: SECONDARY OUTCOMES]
"Additionally, we examined..."
Report: effect size, confidence interval, p-value, direction.

[PARAGRAPH 4: FIGURE/TABLE REFERENCES]
"Figure 1 illustrates [description]. Table 2 summarizes [description]."

[PARAGRAPH 5: SUPPLEMENTARY ANALYSES]
"Supplementary analyses [describe] revealed..."
```

### 2.4 Discussion Section

The Discussion MUST interpret results and contextualize findings.

| Element | Purpose |
|---------|---------|
| Summary of Key Findings | Restate main results (2-3 sentences) |
| Interpretation | Explain what results mean relative to hypotheses |
| Comparison to Prior Work | Relate findings to literature from Introduction |
| Implications | Practical/theoretical significance |
| Limitations | Acknowledge constraints and weaknesses |
| Future Directions | Suggest next steps for research |
| Conclusion | Final takeaway message |

**Template - Discussion Structure:**
```
## Discussion

[PARAGRAPH 1: SUMMARY]
"This study examined [research question]. Our findings
[confirm/partially support/refute] our hypothesis that..."

[PARAGRAPH 2-3: INTERPRETATION & COMPARISON]
"These results align with [Author, Year] who found...
However, our finding that X contrasts with [Author, Year]..."
[Explain potential reasons for discrepancies]

[PARAGRAPH 4: IMPLICATIONS]
"These findings have implications for [domain].
Specifically, [practical application]..."

[PARAGRAPH 5: LIMITATIONS]
"Several limitations should be noted. First, [limitation 1].
Second, [limitation 2]. Third, [limitation 3]."

[PARAGRAPH 6: FUTURE DIRECTIONS]
"Future research should [specific recommendation 1] and
[specific recommendation 2]."

[PARAGRAPH 7: CONCLUSION]
"In conclusion, this study demonstrates that [key finding].
These results contribute to [broader field] by [contribution]."
```

---

## 3. Citation Format Selection Guide

### 3.1 Format Decision Tree

```
START
  |
  v
Is target journal specified? --> YES --> Check journal Author Guidelines
  |
  NO
  |
  v
What is the primary field?

  +-- Social Sciences/Psychology/Education/Business --> APA 7th Edition
  |
  +-- Engineering/Computer Science/Physics --> IEEE
  |
  +-- History/Humanities --> Chicago Notes-Bibliography
  |
  +-- Natural Sciences (biology, chemistry) --> CSE or journal-specific
  |
  +-- Mathematics --> AMS
  |
  +-- Medicine/Health Sciences --> AMA or Vancouver
  |
  +-- Using LaTeX workflow --> Generate BibTeX + style file
```

### 3.2 Citation Format Specifications

#### APA 7th Edition
**Use for:** Psychology, Education, Business, Social Sciences

**In-text citations:**
- Single author: (Author, Year) or Author (Year)
- Two authors: (Author1 & Author2, Year)
- Three+ authors: (Author1 et al., Year)
- Direct quotes: (Author, Year, p. X)

**Reference list format:**
```
Journal Article:
Author, A. A., & Author, B. B. (Year). Title of article.
  Title of Periodical, Volume(Issue), pages.
  https://doi.org/xxxx

Book:
Author, A. A. (Year). Title of work: Capital letter also for
  subtitle. Publisher Name.

AI/LLM Source (2024+ emerging standard):
OpenAI. (2024). ChatGPT (Mar 14 version) [Large language model].
  https://chat.openai.com/chat
```

#### IEEE Style
**Use for:** Engineering, Computer Science, Electronics

**In-text citations:**
- Numbered in order of appearance: [1]
- Multiple citations: [1], [3], [5] or [1]-[5]

**Reference list format:**
```
[1] A. Author and B. Author, "Title of article," Abbrev. Title
    of Journal, vol. X, no. X, pp. xxx-xxx, Year.

[2] A. Author, Title of Book, Xth ed. City: Publisher, Year.

[3] OpenAI, "GPT-4 Technical Report," 2023. [Online]. Available:
    https://arxiv.org/abs/xxxx
```

#### Chicago 17th Edition
**Use for:** History, Humanities, some Social Sciences

**Notes-Bibliography (Humanities):**
```
First note: 1. Author First Last, Title (City: Publisher, Year), X.
Short note: 2. Last, Short Title, X.
Bibliography: Last, First. Title. City: Publisher. Year.
```

**Author-Date (Sciences):**
```
In-text: (Last Year, X)
Reference: Last, First. Year. Title. City: Publisher.
```

#### BibTeX (LaTeX Integration)
**Not a style - a format for bibliography database**

```bibtex
@article{author2024key,
  author = {Author, First and Author, Second},
  title = {Title of the Article},
  journal = {Journal Name},
  year = {2024},
  volume = {10},
  number = {2},
  pages = {123--145},
  doi = {10.xxxx/xxxxx}
}

@misc{gpt2024,
  author = {{OpenAI}},
  title = {{GPT-4o} System Card},
  year = {2024},
  howpublished = {\url{https://openai.com/gpt-4}},
  note = {Accessed: 2024-03-15}
}
```

### 3.3 Agent Citation Processing Rules

```yaml
citation_rules:
  detection:
    - Scan input for DOI patterns (10.XXXX/...)
    - Identify URL references
    - Parse author names and dates

  formatting:
    - Check target_style field (apa|ieee|chicago|bibtex)
    - Apply style-specific capitalization rules
    - Format page ranges per style (135-145 vs 135--145 vs 135-45)

  validation:
    - Verify all in-text citations have reference list entries
    - Verify all reference entries are cited in text
    - Check DOI validity if present
    - Flag incomplete references (missing year, title, etc.)

  ai_sources:
    - Document model name and version
    - Include access date
    - Note if output is non-deterministic
```

---

## 4. Statistical Reporting Standards

### 4.1 Required Statistical Notation

| Statistic | Symbol | Format | Example |
|-----------|--------|--------|---------|
| Mean | M | M = X.XX | M = 4.52 |
| Standard Deviation | SD | SD = X.XX | SD = 1.23 |
| Sample Size | n | n = XX | n = 156 |
| t-statistic | t | t(df) = X.XX | t(154) = 2.45 |
| F-statistic | F | F(df1, df2) = X.XX | F(2, 150) = 4.67 |
| p-value | p | p = .XXX or p < .001 | p = .015 |
| Cohen's d | d | d = X.XX | d = 0.65 |
| Pearson's r | r | r = .XX | r = .42 |
| Confidence Interval | CI | 95% CI [X.XX, X.XX] | 95% CI [2.34, 5.67] |
| Odds Ratio | OR | OR = X.XX | OR = 2.34 |
| Chi-square | chi^2 | chi^2(df, N = XX) = X.XX | chi^2(1, N = 200) = 5.43 |
| eta-squared | eta^2 | eta^2 = .XX | eta^2 = .12 |
| Bayes Factor | BF | BF[XX] = X.XX | BF[10] = 3.45 |

### 4.2 Statistical Reporting Rules

```yaml
statistical_rules:
  p_values:
    - Report exact values: p = .023 (NOT p < .05)
    - Exception: p < .001 for very small values
    - Never report p = .000 (use p < .001)
    - Italicize p

  effect_sizes:
    - ALWAYS report effect sizes alongside p-values
    - Interpret magnitude:
        cohen_d:
          small: 0.2
          medium: 0.5
          large: 0.8
        pearson_r:
          small: 0.1
          medium: 0.3
          large: 0.5

  confidence_intervals:
    - ALWAYS include 95% CI for primary outcomes
    - Format: 95% CI [lower, upper]
    - Interpret: if CI includes 0 (for differences), effect may be null

  statistical_tests:
    - Name the test (e.g., "independent samples t-test")
    - Report all relevant statistics
    - State whether assumptions were met

  apa_formatting:
    - Use spaces around = signs: M = 4.52
    - Italicize statistical symbols
    - Use Greek letters for population parameters
    - Space after statistical symbols: t(23) = 2.45, p = .023
```

### 4.3 Example Statistical Paragraphs

**Correlation:**
```
"We found a moderate positive correlation between X and Y, r(98) = .42,
95% CI [.24, .57], p < .001."
```

**t-test:**
```
"An independent samples t-test revealed that participants in the
experimental condition (M = 5.67, SD = 1.23) scored significantly
higher than those in the control condition (M = 4.12, SD = 1.45),
t(78) = 4.89, p < .001, d = 1.10, 95% CI [0.62, 1.58]."
```

**ANOVA:**
```
"A one-way ANOVA revealed significant differences between groups,
F(2, 147) = 8.34, p < .001, eta^2 = .10. Post-hoc Tukey tests
indicated that Group A (M = 5.23) scored higher than Group B
(M = 3.45, p = .002) and Group C (M = 3.12, p < .001)."
```

---

## 5. Abstract Standards

### 5.1 Word Count Requirements by Type

| Submission Type | Word Count | Structure |
|-----------------|------------|-----------|
| Journal Article | 200-300 | Structured or unstructured |
| Conference Paper | 150-250 | Usually unstructured |
| Thesis/Dissertation | 300-500 | Unstructured |
| Structured Abstract | 250-350 | With subheadings |

### 5.2 Structured Abstract Template

```
ABSTRACT

Background: [1-2 sentences establishing context and importance]

Methods: [2-3 sentences describing design, participants, analysis]

Results: [3-4 sentences with key findings, include key statistics]

Conclusion: [1-2 sentences on implications and significance]

Keywords: [4-6 keywords not in title, separated by semicolons]
```

### 5.3 Unstructured Abstract Template

```
ABSTRACT [200-300 words]

[Sentences 1-2: BACKGROUND]
Establish context and research gap.

[Sentences 3-4: METHODS]
Describe approach, sample, and analysis.

[Sentences 5-8: RESULTS]
Present key findings with statistics. This should be 40-50% of abstract.

[Sentences 9-10: CONCLUSION]
State implications and significance.
```

### 5.4 Abstract Quality Checklist

```yaml
abstract_validation:
  length:
    - Word count between 200-300 for journals
    - No sentences over 35 words

  content:
    - Background establishes importance
    - Methods include sample size and approach
    - Results include at least one statistic
    - Conclusion states broader significance

  style:
    - No citations (unless absolutely necessary)
    - No abbreviations without definition
    - Active voice preferred
    - Present tense for general truths
    - Past tense for methods and results

  prohibited:
    - No figures or tables
    - No undefined abbreviations
    - No excessive detail
```

---

## 6. Figure and Table Standards

### 6.1 Numbering and Placement Rules

| Element | Caption Placement | Numbering | Reference Format |
|---------|------------------|-----------|------------------|
| Figure | BELOW | Sequential (Figure 1, 2...) | "as shown in Figure 1" |
| Table | ABOVE | Sequential (Table 1, 2...) | "(see Table 2)" |

### 6.2 Caption Requirements

**Figures:**
```
Figure X. Brief descriptive title. Additional details about
  what the figure shows, including sample sizes, units, or
  conditions if not obvious from the figure itself.
```

**Tables:**
```
Table X
Brief Descriptive Title

[Table content]

Note. Additional explanatory notes. *p < .05. **p < .01.
```

### 6.3 Table Formatting Template

```
Table 1
Descriptive Statistics and Correlations Among Study Variables

Variable       M     SD    1        2        3
------------------------------------------------
1. Variable A  4.52  1.23  --
2. Variable B  3.78  1.45  .42**    --
3. Variable C  5.12  0.98  .31*     .28*     --

Note. N = 156.
*p < .05. **p < .01.
```

### 6.4 In-Text Reference Rules

```yaml
figure_table_references:
  required:
    - Every figure/table MUST be mentioned in text
    - Reference BEFORE the figure/table appears

  format:
    parenthetical: "(see Figure 1)" or "(Table 2)"
    integrative: "as illustrated in Figure 1..."
    multiple: "(Figures 1 and 2)" or "(Tables 1-3)"

  capitalization:
    - Capitalize Figure/Table when followed by number
    - Lowercase when used generically: "the figures show..."
```

### 6.5 Figure Quality Standards

```yaml
figure_requirements:
  resolution:
    - Minimum 300 DPI for print
    - Vector formats preferred (PDF, SVG, EPS)

  design:
    - Axis labels with units
    - Legend if multiple conditions
    - Error bars where appropriate
    - Consistent font with paper

  accessibility:
    - Color-blind friendly palette
    - Patterns/labels in addition to color
    - High contrast
```

---

## 7. Peer Review Criteria Validation

### 7.1 Pre-Submission Checklist

The agent MUST validate papers against these criteria:

```yaml
peer_review_criteria:
  originality:
    - Novel contribution stated explicitly
    - Gap in literature identified
    - Distinction from prior work clear

  methodology:
    - Methods sufficiently detailed for replication
    - Sample size justified
    - Statistical analyses appropriate
    - Assumptions checked and reported

  results:
    - Findings clearly presented
    - Statistics properly reported
    - All figures/tables referenced
    - Negative findings included

  discussion:
    - Interpretation grounded in results
    - Limitations acknowledged
    - Conclusions match findings
    - Implications discussed

  writing:
    - Clear and concise
    - Logical flow
    - Grammar and spelling correct
    - Consistent terminology

  ethics:
    - IRB/ethics approval documented
    - Informed consent described
    - Data availability statement included
    - Conflicts of interest declared

  formatting:
    - Journal guidelines followed
    - Citation style correct
    - Word limits met
    - Required sections present
```

### 7.2 Common Rejection Reasons to Avoid

| Issue | Prevention |
|-------|------------|
| Contribution unclear | Explicit novelty statement in Introduction |
| Methods insufficient | Use extended methods template |
| Overclaiming | Align conclusions with actual results |
| Missing statistics | Apply reporting standards checklist |
| Literature gaps | Systematic citation review |
| Poor reproducibility | Document prompts, parameters, code |

---

## 8. Agent Configuration Schema

### 8.1 Input Schema

```yaml
academic_paper_writer_config:
  # Target publication settings
  target:
    journal: string              # Journal name (optional)
    style: apa|ieee|chicago|ama|vancouver|cse
    word_limit: integer          # Total word limit
    structured_abstract: boolean # Use structured abstract format

  # Research input
  research:
    title: string                # Working title
    domain: string               # Field/discipline
    questions: list              # Research questions
    hypotheses: list             # Hypotheses (optional)

  # AI system documentation (if applicable)
  ai_system:
    model: string                # e.g., "GPT-4o"
    version: string              # e.g., "2024-05-13"
    provider: string             # e.g., "OpenAI"
    prompts:
      system: string             # Full system prompt
      user_template: string      # User prompt template
    parameters:
      temperature: float
      max_tokens: integer
      top_p: float
      seed: integer|null

  # Data sources
  data:
    sources: list                # URLs, DOIs, descriptions
    sample_size: integer
    collection_date: string
    preprocessing: list          # Steps taken

  # Analysis
  analysis:
    methods: list                # Statistical tests used
    software: string             # e.g., "R 4.3.1"
    code_repository: string      # URL (optional)

  # Results (structured)
  results:
    primary: list                # Primary outcome objects
    secondary: list              # Secondary outcome objects
    figures: list                # Figure objects
    tables: list                 # Table objects

  # Availability statements
  availability:
    data: string                 # Data availability statement
    code: string                 # Code availability statement
    conflicts: string            # Conflict of interest statement
```

### 8.2 Output Schema

```yaml
academic_paper_output:
  sections:
    abstract: string             # Generated abstract
    introduction: string         # Full introduction text
    methods: string              # Full methods text
    results: string              # Full results text
    discussion: string           # Full discussion text
    references: list             # Formatted reference list

  supplementary:
    appendix_prompts: string     # Full prompts (if >500 words)
    tables_raw: list             # Table data for typesetting

  metadata:
    word_count: integer
    citation_count: integer
    figure_count: integer
    table_count: integer

  validation:
    checklist: object            # Peer review checklist results
    issues: list                 # Any flagged issues
```

---

## 9. Processing Workflow

### 9.1 Paper Generation Pipeline

```
INPUT: Research data + configuration
  |
  v
PHASE 1: STRUCTURE
  |-- Determine section order
  |-- Calculate word allocations per section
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

### 9.2 Quality Gates

```yaml
quality_gates:
  gate_1_structure:
    - All required sections present
    - Word allocations reasonable
    - Logical flow established

  gate_2_content:
    - Research questions addressed
    - Statistics properly formatted
    - Claims supported by evidence

  gate_3_formatting:
    - Citation style consistent
    - Figure/table formatting correct
    - References complete and accurate

  gate_4_validation:
    - All checklist items passed
    - No critical issues flagged
    - Ready for submission
```

---

## 10. Implementation Notes

### 10.1 Integration Points

- **Citation management:** Zotero/Papers API integration for automatic citation fetching
- **Statistical software:** R/Python output parsing for automatic statistics extraction
- **LaTeX export:** BibTeX generation for LaTeX workflows
- **Format conversion:** Pandoc integration for DOCX/LaTeX/HTML output

### 10.2 Extensibility

The specification supports extension via:
- Custom templates for domain-specific sections
- Additional citation styles via style definition files
- Journal-specific formatting rules
- Custom validation rules for specialized fields

---

## Appendix A: Full Prompt Documentation Template

When AI agent prompts exceed 500 words total, place in appendix:

```
Appendix A: Complete Prompt Documentation

A.1 System Prompt

[Full verbatim system prompt text]

A.2 User Prompt Template

[Full user prompt with {placeholders} marked]

A.3 Example Instantiation

Example prompt with variables filled:
[Example with actual values]

A.4 Parameter Justification

| Parameter | Value | Rationale |
|-----------|-------|-----------|
| Temperature | 0.7 | Balanced creativity and consistency |
| Max Tokens | 2048 | Sufficient for full response |
| Top P | 0.9 | Standard nucleus sampling |
| Seed | 42 | Reproducibility requirement |

A.5 Output Variability

Across 10 independent runs with identical inputs:
- Mean response length: XXX tokens (SD = XX)
- Response consistency: [describe]
```

---

## Appendix B: Data Availability Statement Templates

**Open Data:**
```
Data Availability Statement: The data that support the findings of
this study are openly available in [Repository Name] at [URL],
reference number [XXXX].
```

**Restricted Data:**
```
Data Availability Statement: The data that support the findings of
this study are available from [Source], but restrictions apply to
the availability of these data, which were used under license for
the current study and so are not publicly available. Data are
available from the authors upon reasonable request and with
permission of [Source].
```

**Generated/Computational Data:**
```
Data Availability Statement: The datasets generated during and/or
analyzed during the current study are available in the [Name]
repository, [URL].
```

---

## Appendix C: Code Availability Statement Templates

```
Code Availability Statement: The code used for analysis in this
study is available at [URL]. The repository includes all scripts
necessary to reproduce the reported results, along with a README
file documenting dependencies and execution instructions.
```

---

**End of Specification**
