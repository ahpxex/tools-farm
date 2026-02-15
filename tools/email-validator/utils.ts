interface ValidationResult {
  valid: boolean;
  issues: string[];
}

export function validate(email: string): ValidationResult {
  const issues: string[] = [];
  const trimmed = email.trim();

  if (trimmed.length === 0) {
    return { valid: false, issues: ["Email address is empty."] };
  }

  if (!trimmed.includes("@")) {
    issues.push("Missing '@' symbol.");
    return { valid: false, issues };
  }

  const atCount = trimmed.split("@").length - 1;
  if (atCount > 1) {
    issues.push("Multiple '@' symbols found.");
  }

  const [local, domain] = trimmed.split("@");

  if (!local || local.length === 0) {
    issues.push("Local part (before @) is empty.");
  }

  if (!domain || domain.length === 0) {
    issues.push("Domain part (after @) is empty.");
  }

  if (local && local.startsWith(".")) {
    issues.push("Local part starts with a dot.");
  }

  if (local && local.endsWith(".")) {
    issues.push("Local part ends with a dot.");
  }

  if (trimmed.includes("..")) {
    issues.push("Contains consecutive dots.");
  }

  if (domain && !domain.includes(".")) {
    issues.push("Domain is missing a top-level domain (e.g., .com).");
  }

  if (domain) {
    const tld = domain.split(".").pop() || "";
    if (tld.length < 2) {
      issues.push("Top-level domain is too short (must be at least 2 characters).");
    }
  }

  if (local && /\s/.test(local)) {
    issues.push("Local part contains whitespace.");
  }

  if (domain && /\s/.test(domain)) {
    issues.push("Domain contains whitespace.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (issues.length === 0 && !emailRegex.test(trimmed)) {
    issues.push("Email does not match expected format.");
  }

  return { valid: issues.length === 0, issues };
}
