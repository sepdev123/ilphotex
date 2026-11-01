/**
 * Form Security Components
 * CSRF token, honeypot, and character counter
 */

// CSRF Token hidden field
export function CSRFToken() {
  const token = localStorage.getItem('ilp_csrf') || '';
  return (
    <input
      type="hidden"
      name="_csrf"
      value={token}
      readOnly
    />
  );
}

// Honeypot field (invisible to users, catches bots)
export function Honeypot() {
  return (
    <div className="hidden" aria-hidden="true">
      <label>
        Leave this field empty
        <input
          type="text"
          name="website_url"
          tabIndex="-1"
          autoComplete="off"
          readOnly
          className="hidden"
        />
      </label>
    </div>
  );
}

// Character counter for textareas
export function CharacterCounter({ current, max }) {
  const percentage = (current / max) * 100;
  const isWarning = percentage > 80;
  const isError = percentage >= 100;

  return (
    <div className="flex items-center justify-between mt-1">
      <div className="flex-1 h-1 bg-[#E2E8F0] rounded-full overflow-hidden mr-2">
        <div
          className={`h-full transition-all duration-300 rounded-full ${
            isError ? 'bg-red-500' : isWarning ? 'bg-amber-500' : 'bg-[#0879C9]'
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <span className={`text-xs font-medium ${
        isError ? 'text-red-500' : isWarning ? 'text-amber-500' : 'text-[#64748B]'
      }`}>
        {current}/{max}
      </span>
    </div>
  );
}

// Secure submit button with loading state
export function SubmitButton({ children, loading, disabled, className }) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className={`w-full rounded-lg bg-[#173A9B] py-3.5 text-white font-semibold hover:bg-[#173A9B]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className || ''}`}
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Processing...
        </span>
      ) : children}
    </button>
  );
}
