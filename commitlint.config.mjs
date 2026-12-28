// Commit messages must follow Conventional Commits: type(scope): summary
// Example: feat(orders): reject orders when the slot is full
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      2,
      'always',
      [
        'repo',
        'api',
        'web',
        'client',
        'db',
        'auth',
        'store',
        'delivery',
        'catalogue',
        'checkout',
        'orders',
        'payments',
        'admin',
        'notifications',
        'ci',
        'deps',
        'docs',
      ],
    ],
  },
};
