export function getPasswordStrength(password: string) {
  const checks = [/.{8,}/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/];
  const score = checks.filter((rule) => rule.test(password)).length;
  const label = score <= 1 ? "Weak" : score <= 3 ? "Medium" : "Strong";
  return { score, label };
}
