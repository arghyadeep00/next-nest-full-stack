import OnboardingForm from "./clinic/(auth)/onboarding/onboarding-form";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="rounded-lg border border-border bg-surface p-8">
        <h1 className="text-2xl font-semibold text-primary">InspirelyMD</h1>
        <p className="mt-2 text-text-secondary">Welcome to the platform.</p>
      </div>
    </main>
  );
}
