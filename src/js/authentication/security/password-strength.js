const common = new Set([
  'password', 'password1', 'password123', '12345678', '123456789', 'qwerty',
  'qwerty123', 'letmein', 'admin123', 'welcome123', 'iloveyou', 'changeme'
]);

/** Advisory estimator only. Enforce length and breached/common-password checks
 * on the server; do not use this result as a policy gate. */
export function assessPasswordStrength(password, { minLength = 12, blocklist = [], estimator } = {}) {
  const value = String(password ?? '');
  const normalized = value.normalize('NFKC').toLowerCase();
  const length = [...value].length;
  const blocked = new Set([...common, ...blocklist].map((item) => String(item).normalize('NFKC').toLowerCase()));
  const checks = {
    length: length >= minLength,
    long: length >= Math.max(16, minLength + 4),
    veryLong: length >= Math.max(20, minLength + 8),
    notCommon: !blocked.has(normalized),
    notRepeated: !(/^(.)\1+$/u.test(value))
  };
  let score = (checks.length ? 2 : 0) + (checks.long ? 1 : 0) +
    (checks.veryLong ? 1 : 0) + (checks.notCommon ? 1 : 0) + (checks.notRepeated ? 1 : 0);
  if (typeof estimator === 'function') {
    const estimate = Number(estimator(value));
    if (Number.isFinite(estimate)) score = Math.max(score, Math.max(0, Math.min(5, Math.round(estimate))));
  }
  if (!checks.length || !checks.notCommon || !checks.notRepeated) score = Math.min(score, 1);
  const valid = checks.length && checks.notCommon && checks.notRepeated;
  return {
    score, maxScore: 5, checks, valid,
    level: score <= 1 ? 'weak' : score <= 2 ? 'fair' : score <= 4 ? 'good' : 'strong',
    advisory: 'Advisory only. Enforce password policy and breached-password checks on the server.'
  };
}

export const passwordStrength = assessPasswordStrength;
