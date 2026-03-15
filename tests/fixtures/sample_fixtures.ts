// Test Fixtures for Academic Paper Writer Agent Validation
// These fixtures provide test data for unit and integration tests

export interface Citation {
  type: 'journal' | 'book' | 'conference' | 'ai_source';
  authors: string[];
  year: number;
  title: string;
  journal?: string;
  volume?: number;
  issue?: number;
  pages?: string;
  doi?: string;
  publisher?: string;
  city?: string;
  model?: string;
  accessDate?: string;
}

export interface StatisticalResult {
  testType: 't_test' | 'anova' | 'correlation' | 'chi_square' | 'regression';
  statisticValue: number;
  df?: number | [number, number];
  pValue: number;
  effectSize?: number;
  effectType?: 'cohen_d' | 'eta_squared' | 'pearson_r' | 'odds_ratio';
  ciLower?: number;
  ciUpper?: number;
  groupMeans?: number[];
  groupSDs?: number[];
}

export interface ResearchInput {
  title: string;
  domain: string;
  questions: string[];
  hypotheses?: string[];
  methodsSummary: string;
  sampleSize: number;
  primaryResults: Array<{
    description: string;
    statistic: string;
    ci?: string;
    pValue?: string;
  }>;
  implications: string;
}

// Citation Test Fixtures

export const citationFixtures = {
  singleAuthorJournal: {
    type: 'journal' as const,
    authors: ['Smith, John A.'],
    year: 2024,
    title: 'Machine learning approaches to governance scaling',
    journal: 'Journal of Computational Social Science',
    volume: 15,
    issue: 3,
    pages: '234-267',
    doi: '10.1007/s42001-024-00345-6'
  },

  twoAuthorJournal: {
    type: 'journal' as const,
    authors: ['Smith, John A.', 'Jones, Mary B.'],
    year: 2024,
    title: 'Machine learning approaches to governance scaling',
    journal: 'Journal of Computational Social Science',
    volume: 15,
    issue: 3,
    pages: '234-267',
    doi: '10.1007/s42001-024-00345-6'
  },

  threePlusAuthorJournal: {
    type: 'journal' as const,
    authors: ['Smith, John A.', 'Jones, Mary B.', 'Williams, Robert K.'],
    year: 2024,
    title: 'Communication scaling in distributed organizations',
    journal: 'Computational Social Networks',
    volume: 11,
    issue: 1,
    pages: '1-28',
    doi: '10.1007/s40649-024-00123-4'
  },

  book: {
    type: 'book' as const,
    authors: ['Williams, Robert K.'],
    year: 2023,
    title: 'Organizational dynamics: Theory and practice',
    publisher: 'Academic Press',
    city: 'New York'
  },

  aiSource: {
    type: 'ai_source' as const,
    authors: ['OpenAI'],
    year: 2024,
    title: 'ChatGPT',
    model: 'Mar 14 version',
    accessDate: '2024-03-15'
  }
};

// Expected outputs by citation style

export const expectedCitations = {
  singleAuthor: {
    apa: {
      inText: '(Smith, 2024)',
      narrative: 'Smith (2024)',
      reference: 'Smith, J. A. (2024). Machine learning approaches to governance scaling. Journal of Computational Social Science, 15(3), 234-267. https://doi.org/10.1007/s42001-024-00345-6'
    },
    ieee: {
      inText: '[1]',
      reference: '[1] J. A. Smith, "Machine learning approaches to governance scaling," J. Comput. Social Sci., vol. 15, no. 3, pp. 234-267, 2024.'
    },
    chicago: {
      inText: '(Smith 2024)',
      reference: 'Smith, John A. 2024. "Machine Learning Approaches to Governance Scaling." Journal of Computational Social Science 15 (3): 234-67.'
    }
  },

  twoAuthor: {
    apa: {
      inText: '(Smith & Jones, 2024)',
      narrative: 'Smith and Jones (2024)',
      reference: 'Smith, J. A., & Jones, M. B. (2024). Machine learning approaches to governance scaling. Journal of Computational Social Science, 15(3), 234-267. https://doi.org/10.1007/s42001-024-00345-6'
    },
    ieee: {
      inText: '[1]',
      reference: '[1] J. A. Smith and M. B. Jones, "Machine learning approaches to governance scaling," J. Comput. Social Sci., vol. 15, no. 3, pp. 234-267, 2024.'
    },
    chicago: {
      inText: '(Smith and Jones 2024)',
      reference: 'Smith, John A., and Mary B. Jones. 2024. "Machine Learning Approaches to Governance Scaling." Journal of Computational Social Science 15 (3): 234-67.'
    }
  },

  threePlusAuthor: {
    apa: {
      inText: '(Smith et al., 2024)',
      narrative: 'Smith et al. (2024)',
      reference: 'Smith, J. A., Jones, M. B., & Williams, R. K. (2024). Communication scaling in distributed organizations. Computational Social Networks, 11(1), 1-28. https://doi.org/10.1007/s40649-024-00123-4'
    },
    ieee: {
      inText: '[1]',
      reference: '[1] J. A. Smith, M. B. Jones, and R. K. Williams, "Communication scaling in distributed organizations," Comput. Social Netw., vol. 11, no. 1, pp. 1-28, 2024.'
    },
    chicago: {
      inText: '(Smith, Jones, and Williams 2024)',
      reference: 'Smith, John A., Mary B. Jones, and Robert K. Williams. 2024. "Communication Scaling in Distributed Organizations." Computational Social Networks 11 (1): 1-28.'
    }
  }
};

// Statistical Test Fixtures

export const statisticsFixtures = {
  tTest: {
    testType: 't_test' as const,
    statisticValue: 2.45,
    df: 154,
    pValue: 0.015,
    effectSize: 0.65,
    effectType: 'cohen_d' as const,
    ciLower: 2.34,
    ciUpper: 5.67,
    groupMeans: [5.67, 4.12],
    groupSDs: [1.23, 1.45]
  },

  anova: {
    testType: 'anova' as const,
    statisticValue: 8.34,
    df: [2, 147] as [number, number],
    pValue: 0.0003,
    effectSize: 0.10,
    effectType: 'eta_squared' as const,
    groupMeans: [5.23, 3.45, 3.12],
    groupSDs: [1.1, 1.2, 1.3]
  },

  correlation: {
    testType: 'correlation' as const,
    statisticValue: 0.42,
    df: 98,
    pValue: 0.0001,
    effectSize: 0.42,
    effectType: 'pearson_r' as const,
    ciLower: 0.24,
    ciUpper: 0.57
  },

  chiSquare: {
    testType: 'chi_square' as const,
    statisticValue: 5.43,
    df: 1,
    pValue: 0.02,
    effectSize: 0.16,
    effectType: 'odds_ratio' as const
  }
};

// Expected statistical outputs

export const expectedStatistics = {
  tTest: {
    apaFormat: 't(154) = 2.45, p = .015, d = 0.65, 95% CI [2.34, 5.67]',
    fullParagraph: 'An independent samples t-test revealed that participants in the experimental condition (M = 5.67, SD = 1.23) scored significantly higher than those in the control condition (M = 4.12, SD = 1.45), t(154) = 2.45, p = .015, d = 0.65, 95% CI [2.34, 5.67].'
  },

  correlation: {
    apaFormat: 'r(98) = .42, 95% CI [.24, .57], p < .001',
    fullParagraph: 'We found a moderate positive correlation between X and Y, r(98) = .42, 95% CI [.24, .57], p < .001.'
  },

  anova: {
    apaFormat: 'F(2, 147) = 8.34, p < .001, eta^2 = .10',
    fullParagraph: 'A one-way ANOVA revealed significant differences between groups, F(2, 147) = 8.34, p < .001, eta^2 = .10. Post-hoc Tukey tests indicated that Group A (M = 5.23) scored higher than Group B (M = 3.45, p = .002) and Group C (M = 3.12, p < .001).'
  }
};

// Abstract Test Fixtures

export const abstractFixtures = {
  structuredInput: {
    title: 'Scaling Laws in Organizational Communication Networks',
    domain: 'Computational Social Science',
    questions: ['Does communication frequency scale as sqrt(N)?'],
    methodsSummary: 'We analyzed communication logs from 50 organizations (N=10-1000 employees)',
    primaryResults: [{
      finding: 'Exponent k=0.52 with 95% CI [0.48, 0.56]',
      statistic: 'BF > 10 favoring k=0.5'
    }],
    implications: 'Supports governance physics framework predictions'
  },

  unstructuredInput: {
    title: 'The Effect of Temperature on Language Model Performance',
    domain: 'Natural Language Processing',
    questions: [
      'How does sampling temperature affect output consistency?',
      'What temperature maximizes task-specific accuracy?'
    ],
    methodsSummary: 'We evaluated GPT-4o on 10 tasks with temperatures from 0.0 to 2.0',
    primaryResults: [{
      finding: 'Temperature 0.3 optimal for classification (accuracy 94%)',
      statistic: 'F(9, 90) = 15.3, p < .001'
    }],
    implications: 'Guidelines for temperature selection in production systems'
  }
};

// AI System Documentation Fixtures

export const aiSystemFixtures = {
  gpt4o: {
    model: 'GPT-4o',
    version: '2024-05-13',
    provider: 'OpenAI',
    prompts: {
      system: 'You are a research assistant analyzing organizational data. Classify each communication into one of five categories: coordination, reporting, social, request, or other.',
      userTemplate: 'Analyze the following communication log for {org_name}. The log contains {message_count} messages from {employee_count} employees over {time_period}.'
    },
    parameters: {
      temperature: 0.3,
      maxTokens: 2048,
      topP: 0.9,
      frequencyPenalty: 0.0,
      presencePenalty: 0.0,
      seed: 42
    },
    runs: 10,
    variance: 'SD = 0.12 in classification accuracy'
  },

  claude: {
    model: 'Claude 3.5 Sonnet',
    version: '2024-06-20',
    provider: 'Anthropic',
    prompts: {
      system: 'You are a scientific writing assistant specializing in computational social science.',
      userTemplate: 'Generate an abstract for a paper titled "{title}" with the following findings: {findings}'
    },
    parameters: {
      temperature: 0.7,
      maxTokens: 500,
      topP: 0.9,
      frequencyPenalty: 0.0,
      presencePenalty: 0.0,
      seed: null
    },
    runs: 5,
    variance: 'SD = 23 words in abstract length'
  }
};

// Full Paper Input Fixture

export const fullPaperInput = {
  target: {
    journal: 'Computational Social Science',
    style: 'apa' as const,
    wordLimit: 8000,
    structuredAbstract: true
  },

  research: {
    title: 'Communication Scaling in Organizations: A Multi-Site Analysis',
    domain: 'Computational Social Science',
    questions: [
      'Does communication frequency scale as sqrt(N)?',
      'Is the scaling exponent stable across organizational types?'
    ],
    hypotheses: [
      'H1: Lambda scales as N^0.5 with k in [0.45, 0.55]'
    ]
  },

  aiSystem: aiSystemFixtures.gpt4o,

  data: {
    sources: [
      'Enron email corpus (https://www.cs.cmu.edu/~enron/)',
      'Slack exports from 12 tech companies'
    ],
    sampleSize: 25000,
    collectionDate: '2025-06-15',
    preprocessing: [
      'Removed automated messages',
      'Aggregated by sender-recipient pairs',
      'Filtered to active employees'
    ]
  },

  analysis: {
    methods: [
      'Power law fitting via maximum likelihood',
      'Bayesian model comparison'
    ],
    software: 'R 4.3.1',
    codeRepository: 'https://github.com/example/scaling-analysis'
  },

  results: {
    primary: [{
      description: 'Exponent estimate',
      statistic: 'k = 0.52',
      ci: '95% CI [0.48, 0.56]',
      pValue: 'BF > 10'
    }],
    secondary: [{
      description: 'R-squared',
      value: '0.78'
    }],
    figures: [{
      id: 1,
      type: 'scatter',
      description: 'Communication frequency vs organization size'
    }],
    tables: [{
      id: 1,
      type: 'descriptive',
      description: 'Summary statistics by organization type'
    }]
  }
};

// Failure Mode Test Fixtures

export const failureModeFixtures = {
  // Style bleed example
  styleBleed: {
    input: citationFixtures.twoAuthorJournal,
    invalidOutput: {
      inText: '(Smith & Jones, 2024)',  // APA style
      reference: '[1] J. A. Smith and M. B. Jones, "Machine learning approaches to governance scaling," J. Comput. Social Sci., vol. 15, no. 3, pp. 234-267, 2024.'  // IEEE style
    }
  },

  // Statistical hallucination example
  statisticalHallucination: {
    input: statisticsFixtures.tTest,
    invalidOutput: {
      reported: 't(154) = 2.45, p = .015, d = 1.10, 95% CI [0.62, 1.58]',
      issues: [
        'Effect size d=1.10 does not match calculated d=0.65',
        'CI [0.62, 1.58] is for effect size, not mean difference'
      ]
    }
  },

  // Structure violation example
  structureViolation: {
    invalidResultsParagraph: 'The finding that k = 0.52 supports the governance physics framework, suggesting that organizations should restructure their communication channels to optimize information flow.',
    issue: 'Interpretation in Results section should be in Discussion'
  },

  // Reference mismatch example
  referenceMismatch: {
    inText: 'Johnson and colleagues (2024)',
    referenceEntry: {
      authors: ['Johnson, K.', 'Smith, M.'],
      year: 2023,
      title: 'Different paper entirely'
    },
    issues: ['Year mismatch (2024 vs 2023)', 'Co-author mismatch (colleagues vs Smith)']
  }
};
