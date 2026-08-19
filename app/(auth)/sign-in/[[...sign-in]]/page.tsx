import { SignIn } from "@clerk/nextjs";

export const metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default function SignInPage() {
  return (
    <section className="auth-page">
      <div className="auth-intro">
        <p className="section-eyebrow">AVENRA ADMIN</p>
        <h1>Welcome back.</h1>
        <p>Sign in to review the enquiries your agency has earned.</p>
      </div>
      <SignIn />
    </section>
  );
}
