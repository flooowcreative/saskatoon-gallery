import type { Metadata } from "next";

import { SubmitForm } from "@/components/SubmitForm";

export const metadata: Metadata = {
  title: "Submit Art",
};

export default function SubmitPage() {
  return (
    <main className="page">
      <section className="section section--split">
        <div className="surface">
          <p className="section-kicker">Community Submissions</p>
          <h1>Invite the city to help build the archive.</h1>
          <p className="section-copy">
            This form creates a moderated submission in Payload, uploads the attached photo,
            and leaves the record pending until you approve it in the admin panel.
          </p>
          <div className="tip-stack">
            <div className="tip-card">
              <strong>What works best</strong>
              <span>One clear photo, a precise pin, and enough detail to verify the piece.</span>
            </div>
            <div className="tip-card">
              <strong>Editorial control</strong>
              <span>Nothing appears publicly until an admin approves it.</span>
            </div>
            <div className="tip-card">
              <strong>Next production step</strong>
              <span>Add Turnstile or another anti-spam check before opening submissions widely.</span>
            </div>
          </div>
        </div>

        <div className="surface">
          <SubmitForm />
        </div>
      </section>
    </main>
  );
}
