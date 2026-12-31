import { getPasswordStrength } from "@/lib/password-strength";

export default function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const { score, label } = getPasswordStrength(password);
  return (
    <div className="text-sm">
      <meter className="w-full" min={0} max={4} low={2} high={4} optimum={4} value={score} />
      <p>Password strength: {label}</p>
    </div>
  );
}
