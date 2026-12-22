import { api } from "../client";

export type ClinicLoginPayload = {
  email: string;
  password: string;
};

export type ClinicSessionUser = {
  uid: string;
  email: string;
  name: string;
  role: string;
  centralAccountUid: string;
  organizationUid: string;
  organizationName: string;
  centerUid: string;
  centerName: string;
};

export type ClinicLoginResponse = {
  user: ClinicSessionUser;
  redirectTo?: string;
};

export async function loginClinic(
  payload: ClinicLoginPayload,
): Promise<ClinicLoginResponse> {
  const response = await api.post<ClinicLoginResponse>("/auth/clinic/login", {
    email: payload.email.trim().toLowerCase(),
    password: payload.password,
  });

  if (!response.success || !response.data) {
    throw new Error(response.message || "Invalid email or password.");
  }

  return response.data;
}

export async function refreshClinicSession(): Promise<void> {
  const response = await api.post<void>("/auth/refresh");
  if (!response.success) {
    throw new Error(response.message || "Unable to refresh clinic session.");
  }
}

export async function logoutClinic(): Promise<void> {
  const response = await api.post<void>("/auth/logout");
  if (!response.success) {
    throw new Error(response.message || "Unable to sign out.");
  }
}
