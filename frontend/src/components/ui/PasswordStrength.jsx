import { getPasswordStrength } from '../../utils/validation';

export default function PasswordStrength({ password }) {
  const { score, label, color } = getPasswordStrength(password);

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2 mb-1">
        <div className="flex-1 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
          <div
            className={`h-full ${color} transition-all duration-300 rounded-full`}
            style={{ width: `${(score / 6) * 100}%` }}
          />
        </div>
        <span className="text-xs font-medium text-[#64748B]">{label}</span>
      </div>
      <ul className="text-xs text-[#64748B] space-y-0.5 pl-1">
        <li className={password.length >= 8 ? 'text-[#16A34A]' : ''}>
          {password.length >= 8 ? '✓' : '○'} At least 8 characters
        </li>
        <li className={/[A-Z]/.test(password) && /[a-z]/.test(password) ? 'text-[#16A34A]' : ''}>
          {/[A-Z]/.test(password) && /[a-z]/.test(password) ? '✓' : '○'} Uppercase & lowercase letters
        </li>
        <li className={/\d/.test(password) ? 'text-[#16A34A]' : ''}>
          {/\d/.test(password) ? '✓' : '○'} At least one number
        </li>
        <li className={/[^a-zA-Z\d]/.test(password) ? 'text-[#16A34A]' : ''}>
          {/[^a-zA-Z\d]/.test(password) ? '✓' : '○'} Special character (recommended)
        </li>
      </ul>
    </div>
  );
}
