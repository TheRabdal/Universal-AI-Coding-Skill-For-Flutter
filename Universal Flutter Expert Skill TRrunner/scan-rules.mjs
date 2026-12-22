export const HIGH = 'high';
export const MEDIUM = 'medium';
export const INFO = 'info';

export const PATTERNS = [
  {
    id: 'private-key',
    label: 'Private key',
    severity: HIGH,
    regex: /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP |ENCRYPTED )?PRIVATE KEY(?: BLOCK)?-----/g,
  },
  {
    id: 'aws-access-key',
    label: 'AWS access key',
    severity: HIGH,
    regex: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g,
  },
  {
    id: 'github-token',
    label: 'GitHub token',
    severity: HIGH,
    regex: /\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60,})\b/g,
  },
  {
    id: 'openai-key',
    label: 'OpenAI API key',
    severity: HIGH,
    regex: /\bsk-(?:(?:proj|svcacct|admin)-[A-Za-z0-9_-]{40,}|[A-Za-z0-9]{48})\b/g,
  },
  {
    id: 'anthropic-key',
    label: 'Anthropic API key',
    severity: HIGH,
    regex: /\bsk-ant-[a-z]+\d{2}-[A-Za-z0-9_-]{60,}/g,
  },
  {
    id: 'stripe-live-key',
    label: 'Stripe live key',
    severity: HIGH,
    regex: /\b[sr]k_live_[0-9A-Za-z]{20,}\b/g,
  },
  {
    id: 'stripe-test-key',
    label: 'Stripe test key',
    severity: MEDIUM,
    regex: /\b[sr]k_test_[0-9A-Za-z]{20,}\b/g,
  },
  {
    id: 'slack-token',
    label: 'Slack token',
    severity: HIGH,
    regex: /\bxox[abprs]-[0-9A-Za-z-]{10,}/g,
  },
  {
    id: 'google-oauth-secret',
    label: 'Google OAuth secret',
    severity: HIGH,
    regex: /\bGOCSPX-[A-Za-z0-9_-]{28}\b/g,
  },
  {
    id: 'sendgrid-key',
    label: 'SendGrid API key',
    severity: HIGH,
    regex: /\bSG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}\b/g,
  },
  {
    id: 'telegram-bot-token',
    label: 'Telegram bot token',
    severity: HIGH,
    regex: /\b\d{8,10}:AA[A-Za-z0-9_-]{33}\b/g,
  },
  {
    id: 'supabase-secret-key',
    label: 'Supabase secret key',
    severity: HIGH,
    regex: /\bsb_secret_[A-Za-z0-9_-]{20,}/g,
  },
  {
    id: 'database-url-password',
    label: 'Database URL + password',
    severity: HIGH,
    regex: /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis|amqps?):\/\/[^\s:@/'"]+:[^\s@/'"]+@[^\s'"]+/g,
  },
  {
    id: 'twilio-key',
    label: 'Twilio API key',
    severity: MEDIUM,
    regex: /\bSK[0-9a-f]{32}\b/g,
  },
  {
    id: 'mailgun-key',
    label: 'Mailgun API key',
    severity: MEDIUM,
    regex: /\bkey-[0-9a-f]{32}\b/g,
  },
  {
    id: 'hardcoded-bearer',
    label: 'Bearer token',
    severity: MEDIUM,
    regex: /['"]Bearer\s+[A-Za-z0-9._~+/-]{20,}=*['"]/g,
  },
  {
    id: 'hardcoded-credential',
    label: 'Password / API key',
    severity: MEDIUM,
    regex: /\b[\w-]*(?:password|passwd|secret|api[_-]?key|apikey|access[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key)[\w-]*['"]?\s*[:=]\s*['"]([^'"\s]{8,})['"]/gi,
    group: 1,
  },
  {
    id: 'google-api-key',
    label: 'Google/Firebase API key',
    severity: INFO,
    regex: /\bAIza[0-9A-Za-z_-]{35}\b/g,
  },
];

export const JWT_PATTERN = /\beyJ[A-Za-z0-9_-]{5,}\.eyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{10,}/g;

export const PLACEHOLDER = /(\*{3,}|<[^>]*>|x{4,}|your[_-]?|example|placeholder|dummy|changeme|redacted|\$\{|\$[A-Z_]{3,}|fromEnvironment|dotenv)/i;

export const IGNORE_MARK = 'trrunner-scan:ignore';

export const SENSITIVE_FILES = [
  /(^|\/)\.env$/,
  /(^|\/)\.env\.(?!example$|sample$|template$)[^/]+$/,
  /\.jks$/,
  /\.keystore$/,
  /(^|\/)key\.properties$/,
  /\.p8$/,
  /\.p12$/,
  /\.mobileprovision$/,
  /(^|\/)service-account[^/]*\.json$/,
  /-adminsdk-[^/]*\.json$/,
];

export const IGNORE_RULES = [
  {
    pattern: '.env',
    sample: '.env',
  },
  {
    pattern: '.env.*',
    sample: '.env.production',
  },
  {
    pattern: 'key.properties',
    sample: 'android/key.properties',
  },
  {
    pattern: '*.jks',
    sample: 'android/app/upload-keystore.jks',
  },
  {
    pattern: '*.keystore',
    sample: 'android/app/release.keystore',
  },
  {
    pattern: '*.p8',
    sample: 'ios/AuthKey_ABC123.p8',
  },
  {
    pattern: '*.p12',
    sample: 'ios/certificate.p12',
  },
  {
    pattern: '*.mobileprovision',
    sample: 'ios/profile.mobileprovision',
  },
  {
    pattern: 'service-account*.json',
    sample: 'service-account.json',
  },
  {
    pattern: '*-adminsdk-*.json',
    sample: 'app-firebase-adminsdk-abc12.json',
  },
];

export const SKIP_DIRS = [
  '.git',
  '.dart_tool',
  '.gradle',
  '.idea',
  '.fvm',
  '.pub-cache',
  'build',
  'node_modules',
  'Pods',
];

export const SKIP_FILES = [
  /(^|\/)\.trrunner$/,
  /(^|\/)trrunner-system-prompt\.txt$/,
  /(^|\/)Modelfile\.trrunner$/,
  /(^|\/)pubspec\.lock$/,
  /\.(?:example|sample|template)$/,
];

export const MAX_FILE_BYTES = 1024 * 1024;
