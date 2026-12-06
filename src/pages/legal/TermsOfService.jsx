import React from "react";
import LegalPageLayout, { LegalSection, LegalListItem } from "./legalShared";

const LAST_UPDATED = "November 24, 2026";

export default function TermsOfService() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      subtitle="These Terms govern your use of UpScroll, a platform of brain-break games and cognitive micro-activities. By creating an account or using UpScroll, you agree to them."
      lastUpdated={LAST_UPDATED}
    >
      <LegalSection title="1. Introduction and Acceptance of Terms">
        <p>
          Welcome to UpScroll. These Terms of Service ("Terms") form an
          agreement between you and the UpScroll team regarding your use of the
          UpScroll website and application (the "Service").
        </p>
        <p>
          By accessing the Service, creating an account, or clicking a sign-up
          or log-in button, you accept these Terms. If you do not agree with
          them, please do not use the Service. You may use the Service only if
          you are legally able to enter into a binding agreement under the laws
          that apply to you. If you are not, you may use the Service only with
          the consent and supervision of a parent or legal guardian, where
          permitted by law.
        </p>
      </LegalSection>

      <LegalSection title="2. User Registration and Account Responsibilities">
        <p>
          UpScroll accounts are created through the sign-up flow, which collects
          your username, email address, and a password.
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            You are responsible for keeping your password confidential and for
            all activity that happens under your account.
          </LegalListItem>
          <LegalListItem>
            You must provide accurate registration information and keep it up to
            date. You can update your display name and avatar from your
            Dashboard profile settings.
          </LegalListItem>
          <LegalListItem>
            Your account is personal to you. Do not share your login credentials
            with others or allow others to use your account.
          </LegalListItem>
          <LegalListItem>
            Take appropriate steps to secure your account if you believe it has
            been compromised.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="3. Acceptable and Prohibited Use of UpScroll">
        <p>
          UpScroll exists to help people reclaim their attention through
          targeted, cognitive micro-actions and storytelling exercises. You may
          use the Service for its intended purpose only.
        </p>
        <p className="font-semibold text-slate-800 dark:text-zinc-200">
          You agree not to:
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            Use the Service in any way that violates applicable laws or
            regulations.
          </LegalListItem>
          <LegalListItem>
            Attempt to access accounts, data, or systems that are not yours, or
            interfere with the Service's operation (including probing, scanning,
            or overloading our servers).
          </LegalListItem>
          <LegalListItem>
            Use automated tools to create accounts, farm Aura Points, or
            manipulate streaks, scores, or achievements.
          </LegalListItem>
          <LegalListItem>
            Upload content or an avatar that is unlawful, harassing, hateful,
            obscene, or infringes the rights of others.
          </LegalListItem>
          <LegalListItem>
            Resell, sublicense, or create a competing service from parts of
            UpScroll.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="4. Brain-Break Games, Activities and Features">
        <p>
          The Service includes games and activities such as Memory & Logic games
          (for example Memory Matrix, Sudoku, Word Search, Flip Flop), the Facts
          Station, and Creative Thinking activities (caption writing, story
          writing, and journaling).
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            Features may change, be renamed, be added, or be removed as the
            Service evolves.
          </LegalListItem>
          <LegalListItem>
            Activity content is provided for engagement and practice; it is not
            medical, psychological, or therapeutic advice, and using UpScroll
            does not create any care provider relationship.
          </LegalListItem>
          <LegalListItem>
            Your activity results (scores, levels, accuracy) are recorded so
            they can be shown in your game history and streak calendar.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="5. Aura Points, Scoring and Achievements">
        <p>
          Completing qualifying activities earns Aura Points, and maintaining
          activity on consecutive days builds streaks. These are tracked
          server-side and displayed on your Dashboard.
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            Aura Points, streaks, and level names are engagement features with
            no monetary value. They cannot be sold, transferred, or exchanged,
            and we do not owe you anything of value for earning them.
          </LegalListItem>
          <LegalListItem>
            A day only counts toward a streak when at least one qualifying
            activity is completed. Merely logging in does not count.
          </LegalListItem>
          <LegalListItem>
            We may correct, recalibrate, or void points and streaks that were
            earned through bugs, abuse, or manipulation.
          </LegalListItem>
          <LegalListItem>
            The specific points values for each activity are determined by the
            Service and may change.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="6. User Conduct and Misuse of the Platform">
        <ul className="space-y-2 list-none">
          <LegalListItem>
            Be respectful in how you name yourself and represent your profile.
            Usernames and avatars are visible as part of your account.
          </LegalListItem>
          <LegalListItem>
            Do not attempt to exploit bugs, race conditions, or API endpoints to
            gain unfair Aura Points, streaks, or access.
          </LegalListItem>
          <LegalListItem>
            Do not use the Service while it may endanger you or others (for
            example, playing while driving).
          </LegalListItem>
          <LegalListItem>
            We may investigate suspected misuse and may suspend or restrict
            accounts, as described in Section 8.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="7. Service Availability and Modifications">
        <p>
          The Service is provided as a hosted web application. We aim to keep it
          available, but availability is not guaranteed.
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            The Service may be unavailable during maintenance, outages, or
            issues with our hosting provider. The application is designed to
            show limited fallback data if the backend cannot be reached, but
            features that require the backend may not function during outages.
          </LegalListItem>
          <LegalListItem>
            We may add, modify, or discontinue features, activities, and parts
            of the Service at any time.
          </LegalListItem>
          <LegalListItem>
            The Service is provided "as is" and "as available", without
            warranties of uninterrupted availability.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="8. Account Suspension and Termination">
        <ul className="space-y-2 list-none">
          <LegalListItem>
            You may stop using the Service at any time and log out from your
            Dashboard.
          </LegalListItem>
          <LegalListItem>
            We may suspend or terminate your access if you materially breach
            these Terms, misuse the Service, or create risk or legal exposure
            for us. Where practical, we will try to notify you of the reason.
          </LegalListItem>
          <LegalListItem>
            Upon termination, your right to use the Service ends immediately,
            and data associated with your account may be handled as described in
            the{" "}
            <a
              href="/privacy"
              className="text-indigo-600 dark:text-cyan-400 font-semibold hover:underline"
            >
              Privacy Policy
            </a>
            .
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="9. Limitations of Liability">
        <p>
          To the fullest extent permitted by law, UpScroll and its team will not
          be liable for indirect, incidental, special, consequential, or
          punitive damages, or for lost data, lost points or streaks, lost
          profits, or loss of enjoyment arising from your use of (or inability
          to use) the Service.
        </p>
        <p>
          Nothing in these Terms limits liability that cannot be limited by law,
          such as liability for gross negligence or willful misconduct in your
          jurisdiction.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to the Terms and Contact">
        <p>
          We may update these Terms from time to time. When we do, we will
          update the "Last updated" date on this page. Significant changes may
          also be announced in the app. Your continued use of the Service after
          changes take effect means you accept the updated Terms.
        </p>
        <p>Questions about these Terms can be sent to the UpScroll team.</p>
      </LegalSection>
    </LegalPageLayout>
  );
}
