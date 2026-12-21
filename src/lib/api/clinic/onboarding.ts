import { api } from "../client";

export type ClinicOnboardingPayload = {
  centralAccountName: string;
  organizationName: string;
  initialCenterName: string;
  initialCenterAddress?: string;
  initialCenterPhone?: string;
  initialCenterTimezone?: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone?: string;
  password: string;
};

export type ClinicOnboardingResponse = {
  uid: string;
  status: "PENDING";
  centralAccountUid: string;
  organizationUid: string;
  centerUid: string;
  ownerUserUid: string;
};

export async function submitClinicOnboarding(
  payload: ClinicOnboardingPayload,
): Promise<ClinicOnboardingResponse> {
  const response = await api.post<ClinicOnboardingResponse>(
    "/clinic/onboarding",
    payload,
  );
  if (!response.success || !response.data) {
    throw new Error(response.message || "Unable to submit onboarding.");
  }
  return response.data;
}
