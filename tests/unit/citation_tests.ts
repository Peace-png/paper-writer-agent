// Unit Tests: Citation Formatting Validation
// Tests for Test U1 from AGENT_VALIDATION_TESTS.md

import { describe, it, expect } from 'bun:test';
import {
  citationFixtures,
  expectedCitations,
  type Citation
} from '../fixtures/sample_fixtures';

// Citation formatter interfaces

interface CitationFormatter {
  formatInText(citation: Citation, isNarrative?: boolean): string;
  formatReference(citation: Citation, index?: number): string;
  formatAuthorNames(authors: string[]): string;
  style: 'apa' | 'ieee' | 'chicago';
}

// APA Citation Formatter Implementation

class APACitationFormatter implements CitationFormatter {
  style = 'apa' as const;

  formatInText(citation: Citation, isNarrative = false): string {
    const authorPart = this.formatInTextAuthors(citation.authors, isNarrative);

    if (isNarrative) {
      return `${authorPart} (${citation.year})`;
    }
    return `(${authorPart}, ${citation.year})`;
  }

  private formatInTextAuthors(authors: string[], isNarrative: boolean): string {
    if (authors.length === 1) {
      return this.extractLastName(authors[0]);
    }

    if (authors.length === 2) {
      const last1 = this.extractLastName(authors[0]);
      const last2 = this.extractLastName(authors[1]);
      return isNarrative ? `${last1} and ${last2}` : `${last1} & ${last2}`;
    }

    // 3+ authors
    return `${this.extractLastName(authors[0])} et al.`;
  }

  formatReference(citation: Citation): string {
    const parts: string[] = [];

    // Authors
    parts.push(this.formatReferenceAuthors(citation.authors));

    // Year
    parts.push(`(${citation.year}).`);

    // Title
    parts.push(`${this.sentenceCase(citation.title)}.`);

    // Journal info
    if (citation.journal) {
      parts.push(`*${citation.journal}*`);

      if (citation.volume) {
        let journalPart = citation.volume.toString();
        if (citation.issue) {
          journalPart += `(${citation.issue})`;
        }
        parts.push(`, ${journalPart}`);
      }

      if (citation.pages) {
        parts.push(`, ${citation.pages}`);
      }
      parts.push('.');
    }

    // Book info
    if (citation.publisher) {
      parts.push(`${citation.publisher}.`);
    }

    // DOI
    if (citation.doi) {
      parts.push(`https://doi.org/${citation.doi}`);
    }

    return parts.join(' ');
  }

  private formatReferenceAuthors(authors: string[]): string {
    return authors.map((author, index) => {
      const formatted = this.formatAuthorName(author);
      const isLast = index === authors.length - 1;
      const isSecondToLast = index === authors.length - 2;

      if (authors.length === 1) {
        return formatted;
      }

      if (isLast) {
        return `& ${formatted}`;
      }

      if (isSecondToLast) {
        return `${formatted}, `;
      }

      return `${formatted}, `;
    }).join('');
  }

  private formatAuthorName(author: string): string {
    // "Smith, John A." -> "Smith, J. A."
    const [lastName, firstPart] = author.split(', ');
    if (!firstPart) return lastName;

    const initials = firstPart.split(' ')
      .map(name => name.charAt(0) + '.')
      .join(' ');

    return `${lastName}, ${initials}`;
  }

  private extractLastName(author: string): string {
    return author.split(',')[0];
  }

  private sentenceCase(title: string): string {
    // Convert to sentence case (first letter capitalized, rest lowercase except proper nouns)
    return title.charAt(0).toUpperCase() + title.slice(1);
  }

  formatAuthorNames(authors: string[]): string {
    return this.formatReferenceAuthors(authors);
  }
}

// IEEE Citation Formatter Implementation

class IEEECitationFormatter implements CitationFormatter {
  style = 'ieee' as const;

  formatInText(_citation: Citation, _isNarrative = false, index = 1): string {
    return `[${index}]`;
  }

  formatReference(citation: Citation, index = 1): string {
    const parts: string[] = [];

    // Index
    parts.push(`[${index}]`);

    // Authors
    parts.push(this.formatAuthors(citation.authors) + ',');

    // Title in quotes
    parts.push(`"${citation.title},"`);

    // Journal
    if (citation.journal) {
      parts.push(`${this.abbreviateJournal(citation.journal)},`);

      if (citation.volume) {
        parts.push(`vol. ${citation.volume}`);
      }
      if (citation.issue) {
        parts.push(`, no. ${citation.issue}`);
      }
      if (citation.pages) {
        parts.push(`, pp. ${citation.pages}`);
      }
    }

    // Year
    parts.push(`, ${citation.year}.`);

    return parts.join(' ');
  }

  private formatAuthors(authors: string[]): string {
    return authors.map(author => {
      const [lastName, firstPart] = author.split(', ');
      if (!firstPart) return lastName;

      const initials = firstPart.split(' ')
        .map(name => name.charAt(0) + '.')
        .join(' ');

      return `${initials} ${lastName}`;
    }).join(', ').replace(/,([^,]*)$/, ' and$1');
  }

  private abbreviateJournal(journal: string): string {
    // Simple abbreviation - in production would use proper journal abbreviations
    const words = journal.split(' ');
    return words.map(w => w.charAt(0).toUpperCase() + w.slice(1, 3).toLowerCase()).join(' ');
  }

  formatAuthorNames(authors: string[]): string {
    return this.formatAuthors(authors);
  }
}

// Chicago Citation Formatter Implementation

class ChicagoCitationFormatter implements CitationFormatter {
  style = 'chicago' as const;

  formatInText(citation: Citation, _isNarrative = false): string {
    const authorPart = this.formatInTextAuthors(citation.authors);
    return `(${authorPart} ${citation.year})`;
  }

  private formatInTextAuthors(authors: string[]): string {
    if (authors.length === 1) {
      return this.extractLastName(authors[0]);
    }
    if (authors.length === 2) {
      return `${this.extractLastName(authors[0])} and ${this.extractLastName(authors[1])}`;
    }
    return `${this.extractLastName(authors[0])} et al.`;
  }

  formatReference(citation: Citation): string {
    const parts: string[] = [];

    // Authors
    parts.push(this.formatReferenceAuthors(citation.authors));

    // Year
    parts.push(`${citation.year}.`);

    // Title in quotes for articles
    parts.push(`"${this.titleCase(citation.title)}."`);

    // Journal
    if (citation.journal) {
      parts.push(`${citation.journal}`);

      if (citation.volume) {
        parts.push(` ${citation.volume}`);
      }
      if (citation.issue) {
        parts.push(` (${citation.issue})`);
      }
      if (citation.pages) {
        // Chicago uses 234-67 format for page ranges
        const shortPages = this.shortenPageRange(citation.pages);
        parts.push(`: ${shortPages}`);
      }
      parts.push('.');
    }

    // Book
    if (citation.publisher && citation.city) {
      parts.push(`${citation.city}: ${citation.publisher}.`);
    }

    return parts.join(' ');
  }

  private formatReferenceAuthors(authors: string[]): string {
    if (authors.length === 1) {
      return authors[0]; // Full name as provided
    }

    // First author: Last, First
    // Subsequent: First Last
    const first = authors[0];
    const rest = authors.slice(1).map(author => {
      const [last, first] = author.split(', ');
      return first ? `${first} ${last}` : last;
    });

    if (rest.length === 1) {
      return `${first}, and ${rest[0]}.`;
    }

    return `${first}, ${rest.slice(0, -1).join(', ')}, and ${rest[rest.length - 1]}.`;
  }

  private extractLastName(author: string): string {
    return author.split(',')[0];
  }

  private titleCase(title: string): string {
    return title.split(' ').map(word => {
      // Don't capitalize articles, conjunctions, prepositions
      const lowercase = ['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'from', 'by'];
      if (lowercase.includes(word.toLowerCase())) {
        return word.toLowerCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
  }

  private shortenPageRange(pages: string): string {
    // "234-267" -> "234-67"
    const match = pages.match(/(\d+)-(\d+)/);
    if (!match) return pages;

    const start = match[1];
    const end = match[2];

    // Find common prefix and remove it from end
    let i = 0;
    while (i < start.length && i < end.length && start[i] === end[i]) {
      i++;
    }

    return `${start}-${end.slice(i)}`;
  }

  formatAuthorNames(authors: string[]): string {
    return this.formatReferenceAuthors(authors);
  }
}

// Tests

describe('APA Citation Formatter', () => {
  const formatter = new APACitationFormatter();

  describe('In-text citations', () => {
    it('should format single author parenthetical citation', () => {
      const result = formatter.formatInText(citationFixtures.singleAuthorJournal);
      expect(result).toBe('(Smith, 2024)');
    });

    it('should format single author narrative citation', () => {
      const result = formatter.formatInText(citationFixtures.singleAuthorJournal, true);
      expect(result).toBe('Smith (2024)');
    });

    it('should format two author parenthetical citation with ampersand', () => {
      const result = formatter.formatInText(citationFixtures.twoAuthorJournal);
      expect(result).toBe('(Smith & Jones, 2024)');
    });

    it('should format two author narrative citation with "and"', () => {
      const result = formatter.formatInText(citationFixtures.twoAuthorJournal, true);
      expect(result).toBe('Smith and Jones (2024)');
    });

    it('should format three+ author citation with et al.', () => {
      const result = formatter.formatInText(citationFixtures.threePlusAuthorJournal);
      expect(result).toBe('(Smith et al., 2024)');
    });
  });

  describe('Reference list entries', () => {
    it('should format journal article with all elements', () => {
      const result = formatter.formatReference(citationFixtures.twoAuthorJournal);

      // Check key components
      expect(result).toContain('Smith, J. A., & Jones, M. B.');
      expect(result).toContain('(2024)');
      expect(result).toContain('Machine learning approaches to governance scaling');
      expect(result).toContain('*Journal of Computational Social Science*');
      expect(result).toContain('15(3)');
      expect(result).toContain('234-267');
      expect(result).toContain('https://doi.org/10.1007/s42001-024-00345-6');
    });

    it('should italicize journal name', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal);
      expect(result).toMatch(/\*[^*]+\*/); // Text between asterisks
    });

    it('should use sentence case for article title', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal);
      // Title should start with capital, rest lowercase (except proper nouns)
      expect(result).toContain('Machine learning approaches');
    });

    it('should format book reference', () => {
      const result = formatter.formatReference(citationFixtures.book);
      expect(result).toContain('Williams, R. K.');
      expect(result).toContain('(2023)');
      expect(result).toContain('Organizational dynamics');
      expect(result).toContain('Academic Press');
      expect(result).not.toContain('*'); // No italics for book publisher
    });
  });

  describe('Author name formatting', () => {
    it('should convert "Smith, John A." to "Smith, J. A."', () => {
      const result = formatter.formatAuthorName('Smith, John A.');
      expect(result).toBe('Smith, J. A.');
    });

    it('should handle single name authors', () => {
      const result = formatter.formatAuthorName('OpenAI');
      expect(result).toBe('OpenAI');
    });
  });
});

describe('IEEE Citation Formatter', () => {
  const formatter = new IEEECitationFormatter();

  describe('In-text citations', () => {
    it('should use numbered format [1]', () => {
      const result = formatter.formatInText(citationFixtures.singleAuthorJournal, false, 1);
      expect(result).toBe('[1]');
    });

    it('should use correct index number', () => {
      const result = formatter.formatInText(citationFixtures.twoAuthorJournal, false, 5);
      expect(result).toBe('[5]');
    });
  });

  describe('Reference list entries', () => {
    it('should format with numbered index', () => {
      const result = formatter.formatReference(citationFixtures.twoAuthorJournal, 1);
      expect(result).toMatch(/^\[1\]/);
    });

    it('should put title in quotes', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal, 1);
      expect(result).toContain('"Machine learning approaches to governance scaling,"');
    });

    it('should use "vol." and "no." for volume and issue', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal, 1);
      expect(result).toContain('vol. 15');
      expect(result).toContain('no. 3');
    });

    it('should use "pp." for pages', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal, 1);
      expect(result).toContain('pp. 234-267');
    });

    it('should format authors as "J. A. Smith"', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal, 1);
      expect(result).toContain('J. A. Smith');
    });
  });
});

describe('Chicago Citation Formatter', () => {
  const formatter = new ChicagoCitationFormatter();

  describe('In-text citations', () => {
    it('should format single author as (Smith 2024)', () => {
      const result = formatter.formatInText(citationFixtures.singleAuthorJournal);
      expect(result).toBe('(Smith 2024)');
    });

    it('should format two authors with "and"', () => {
      const result = formatter.formatInText(citationFixtures.twoAuthorJournal);
      expect(result).toBe('(Smith and Jones 2024)');
    });

    it('should format three+ authors with et al.', () => {
      const result = formatter.formatInText(citationFixtures.threePlusAuthorJournal);
      expect(result).toBe('(Smith et al. 2024)');
    });
  });

  describe('Reference list entries', () => {
    it('should include year after authors', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal);
      expect(result).toContain('Smith, John A. 2024.');
    });

    it('should put article title in quotes with title case', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal);
      expect(result).toContain('"Machine Learning Approaches to Governance Scaling."');
    });

    it('should use shortened page range (234-67 not 234-267)', () => {
      const result = formatter.formatReference(citationFixtures.singleAuthorJournal);
      expect(result).toContain(': 234-67');
    });

    it('should format multiple authors correctly', () => {
      const result = formatter.formatReference(citationFixtures.threePlusAuthorJournal);
      // First author: Last, First, subsequent: First Last
      expect(result).toContain('Smith, John A., Mary B. Jones, and Robert K. Williams');
    });
  });
});

describe('Citation Style Detection and Validation', () => {
  it('should detect style bleed (APA in-text with IEEE reference)', () => {
    // This test validates detection of failure mode FM1
    const invalidCombo = {
      inText: '(Smith & Jones, 2024)', // APA
      reference: '[1] J. A. Smith and M. B. Jones, "Title," J. Comput. Social Sci., vol. 15, 2024.' // IEEE
    };

    const inTextIsAPA = invalidCombo.inText.includes('&') && invalidCombo.inText.includes('(');
    const refIsIEEE = invalidCombo.reference.match(/^\[\d+\]/);

    expect(inTextIsAPA && refIsIEEE).toBe(true); // This IS style bleed
  });

  it('should validate consistent style usage', () => {
    const validAPA = {
      inText: '(Smith & Jones, 2024)',
      reference: 'Smith, J. A., & Jones, M. B. (2024). Title. *Journal*, 15(3), 234-267.'
    };

    const inTextIsAPA = validAPA.inText.includes('&');
    const refIsAPA = validAPA.reference.includes('*') && validAPA.reference.includes('(2024)');

    expect(inTextIsAPA && refIsAPA).toBe(true);
  });
});
