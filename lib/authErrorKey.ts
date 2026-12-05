import type { AuthErrorish } from "./authErrorMessage";
import type { MessageKey } from "./i18n/messages/en";

/**
 * Which of OUR sentences an error from the sign-in service should show
 * (Louis, 2026-12-05: a German tester registering saw "Invalid login
 * credentials" in English). The service answers in English with its own
 * wording; passing that through put English into the German flow and, for
 * sign-up, said something that did not match what happened.
 *
 * Matches on the service's error code first and its wording second. Returns
 * null for anything unknown, which then falls back to the generic sentence
 * rather than showing a raw backend message.
 */
export type AuthContext = "login" | "signup" | "reset";

export function authErrorKey(error: AuthErrorish, context: AuthContext): MessageKey | null {
  if (!error) return null;
  const code = String((error as { code?: string }).code ?? "").toLowerCase();
  const message = String(error.message ?? "").toLowerCase();
  const has = (...words: string[]) => words.some((word) => code.includes(word) || message.includes(word));

  if (has("invalid_credentials", "invalid login credentials")) {
    // Registering with an address that already has an account can surface here.
    return context === "signup" ? "auth.error.invalidCredentialsSignup" : "auth.error.invalidCredentials";
  }
  if (has("user_already_exists", "already registered", "already been registered", "email_exists")) return "auth.signup.emailTaken";
  if (has("weak_password", "password should be at least", "password is too short", "at least 6 characters")) return "auth.error.weakPassword";
  if (has("email_address_invalid", "validate email", "invalid format", "invalid email", "is invalid")) return "auth.error.invalidEmail";
  if (has("over_email_send_rate_limit", "over_request_rate_limit", "rate limit", "for security purposes", "too many")) return "auth.error.rateLimit";
  if (has("email_not_confirmed", "email not confirmed")) return "auth.error.emailNotConfirmed";
  if (has("signup_disabled", "signups not allowed")) return "auth.error.signupClosed";
  if (has("same_password", "different from the old password")) return "auth.error.samePassword";
  return null;
}
