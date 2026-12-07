/**
 * Auth API — backend ke `/api/auth/*` endpoints.
 * Har function seedha backend se baat karta hai; token ka intezam
 * `lib/api-client` + `store/auth` karte hain.
 */
import { api } from "@/lib";
import type { AuthResponse, User } from "@/types";
import { normalizeUser, type BackendUser } from "./users";
import type { MessageResponse } from "./types";

export type OtpPurpose =
  "email_verification" | "password_reset" | "email_recovery" | "email_change";

/** Backend AuthResponse me user ka role object hota hai — normalize karo. */
type RawAuthResponse = Omit<AuthResponse, "user"> & { user: BackendUser };

function withNormalizedUser(res: RawAuthResponse): AuthResponse {
  return { ...res, user: normalizeUser(res.user) };
}

export interface SignupParams {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface SignupResponse extends MessageResponse {
  userId: string;
}

export async function signup(input: SignupParams): Promise<SignupResponse> {
  return api.post<SignupResponse>("/auth/signup", { body: input, auth: false });
}

export interface VerifyEmailParams {
  email: string;
  otp: string;
}

export async function verifyEmail(input: VerifyEmailParams): Promise<AuthResponse> {
  return withNormalizedUser(
    await api.post<RawAuthResponse>("/auth/verify-email", { body: input, auth: false }),
  );
}

export interface ResendOtpParams {
  email: string;
  purpose: OtpPurpose;
}

export async function resendOtp(input: ResendOtpParams): Promise<MessageResponse> {
  return api.post<MessageResponse>("/auth/resend-otp", { body: input, auth: false });
}

export interface LoginParams {
  email: string;
  password: string;
}

export async function login(input: LoginParams): Promise<AuthResponse> {
  return withNormalizedUser(
    await api.post<RawAuthResponse>("/auth/login", { body: input, auth: false }),
  );
}

export async function refresh(refreshToken: string): Promise<AuthResponse> {
  return withNormalizedUser(
    await api.post<RawAuthResponse>("/auth/refresh", { body: { refreshToken }, auth: false }),
  );
}

export async function logout(): Promise<void> {
  try {
    await api.post<void>("/auth/logout", {});
  } catch {
    // logout hamesha local state bhi clear karega — error ignore
  }
}

export async function forgotPassword(email: string): Promise<MessageResponse> {
  return api.post<MessageResponse>("/auth/forgot-password", { body: { email }, auth: false });
}

export interface ResetPasswordParams {
  email: string;
  otp: string;
  newPassword: string;
}

export async function resetPassword(input: ResetPasswordParams): Promise<MessageResponse> {
  return api.post<MessageResponse>("/auth/reset-password", { body: input, auth: false });
}

export async function forgotEmail(phone: string): Promise<MessageResponse> {
  return api.post<MessageResponse>("/auth/forgot-email", { body: { phone }, auth: false });
}

export interface RecoverEmailParams {
  phone: string;
  otp: string;
}

export interface RecoverEmailResponse {
  email: string;
}

export async function recoverEmail(input: RecoverEmailParams): Promise<RecoverEmailResponse> {
  return api.post<RecoverEmailResponse>("/auth/recover-email", { body: input, auth: false });
}

export async function requestEmailChange(newEmail: string): Promise<MessageResponse> {
  return api.post<MessageResponse>("/auth/change-email/request", { body: { newEmail } });
}

export interface ConfirmEmailChangeParams {
  newEmail: string;
  otp: string;
}

export interface ConfirmEmailChangeResponse {
  user: User;
}

export async function confirmEmailChange(
  input: ConfirmEmailChangeParams,
): Promise<ConfirmEmailChangeResponse> {
  const res = await api.post<{ user: BackendUser }>("/auth/change-email/confirm", { body: input });
  return { user: normalizeUser(res.user) };
}
