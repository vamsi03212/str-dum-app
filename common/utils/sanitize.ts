/**
 * Utility to sanitize input strings against potential XSS and basic SQL injection patterns.
 */
export const sanitizeInput = (input: string): string => {
  if (!input) return '';

  // 1. Basic XSS Prevention (escaping HTML characters)
  let sanitized = input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');

  // 2. Prevent SQL injection patterns (basic filtering of common keywords used in injection)
  // Note: True SQL prevention happens on the backend, but we filter obvious suspicious strings here.
  const suspiciousPatterns = [
    /DROP\s+TABLE/gi,
    /DELETE\s+FROM/gi,
    /SELECT\s+\*\s+FROM/gi,
    /INSERT\s+INTO/gi,
    /UPDATE\s+.*\s+SET/gi,
    /UNION\s+SELECT/gi,
    /--/g,
    /;/g,
  ];

  suspiciousPatterns.forEach((pattern) => {
    sanitized = sanitized.replace(pattern, '');
  });

  return sanitized.trim();
};
