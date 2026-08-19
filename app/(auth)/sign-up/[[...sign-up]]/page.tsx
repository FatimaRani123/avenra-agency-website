import { SignUp } from "@clerk/nextjs";

export const metadata = { title: "Create admin account", robots: { index: false, follow: false } };

export default function SignUpPage() {
  return (
    <section className="auth-page">
      <div className="auth-intro">
        <p className="section-eyebrow">FIRST-TIME SETUP</p>
        <h1>Create your admin account.</h1>
        <p>After sign-up, add your Clerk user ID to <code>ADMIN_USER_IDS</code> so only you can open the dashboard.</p>
      </div>
      <SignUp />
    </section>
  );
}
