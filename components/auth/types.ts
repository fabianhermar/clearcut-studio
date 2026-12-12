export type OAuthProvider = "google" | "microsoft" | "github";

export interface AuthAsidePillar {
  title: string;
  desc: string;
}

export interface AuthDictionary {
  headerSignIn: string;
  headerRegister: string;
  backToStudio: string;
  tabs: {
    login: string;
    register: string;
  };
  oauth: {
    google: string;
    microsoft: string;
    github: string;
    divider: string;
    pendingNotice: string;
  };
  login: {
    badge: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    forgotPassword: string;
    submit: string;
    submitting: string;
    noAccount: string;
    createOne: string;
    previewNotice: string;
  };
  register: {
    badge: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    acceptTermsPrefix: string;
    termsLink: string;
    and: string;
    privacyLink: string;
    submit: string;
    submitting: string;
    hasAccount: string;
    signIn: string;
    strength: {
      label: string;
      weak: string;
      fair: string;
      good: string;
      strong: string;
    };
    previewNotice: string;
  };
  forgot: {
    badge: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    submitting: string;
    backToLogin: string;
    sentTitle: string;
    sentDesc: string;
  };
  validation: {
    nameMin: string;
    emailInvalid: string;
    passwordMin: string;
    passwordMismatch: string;
    acceptTerms: string;
  };
  aside: {
    eyebrow: string;
    headline: string;
    description: string;
    pillars: AuthAsidePillar[];
    footnote: string;
  };
  modal: {
    title: string;
    subtitle: string;
  };
}

export type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4;

export function getPasswordStrength(password: string): PasswordStrengthLevel {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.min(4, Math.max(1, score)) as PasswordStrengthLevel;
}
