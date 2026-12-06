import React from "react";
import LegalPageLayout, { LegalSection, LegalListItem } from "./legalShared";

const LAST_UPDATED = "November 24, 2026";

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="This policy explains what information UpScroll collects, how it is used, and the choices you have. It describes only practices that exist in the current application."
      lastUpdated={LAST_UPDATED}
    >
      <LegalSection title="1. What Personal Information Is Collected">
        <p>
          UpScroll is designed to collect as little personal information as
          possible. In the current version of the Service we collect:
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            <strong>Account information:</strong> username, email address, and
            password (handled during sign-up and log-in; passwords are not
            stored in the browser).
          </LegalListItem>
          <LegalListItem>
            <strong>Profile information:</strong> an optional avatar image you
            can upload, and your display name.
          </LegalListItem>
          <LegalListItem>
            <strong>Activity information:</strong> results of games and
            activities you complete, such as the activity type, game name, score
            or accuracy, Aura Points earned, and when the activity was
            completed.
          </LegalListItem>
          <LegalListItem>
            <strong>Interface preference:</strong> your light/dark theme choice.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="2. Information Collected During Registration and Login">
        <p>
          When you create an account or log in, the Service authenticates you
          against its backend and stores an authentication token plus your
          username, email, and avatar URL in your browser's localStorage so you
          stay logged in between visits. Your join date may also be stored
          locally to display "member since" on your Dashboard.
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            Your authentication token is sent with every request to the backend
            in an Authorization header to identify your account.
          </LegalListItem>
          <LegalListItem>
            If you log out, the token, email, username, and avatar entries are
            removed from localStorage.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="3. Data Generated Through Games, Activities and Interactions">
        <p>
          When you complete a game or activity, the result is submitted to the
          backend so it can appear in your Dashboard: your Aura Points total,
          your current and longest streak, your activity calendar, and your game
          history. Streak data is also requested per calendar month (year and
          month) to render your monthly activity calendar.
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            We collect what you did (activity type and name), how you did
            (score, level, accuracy, duration where reported), and when you did
            it (completion timestamp).
          </LegalListItem>
          <LegalListItem>
            Creative activities such as caption, story, and journaling entries
            you submit may be included in activity records associated with your
            account.
          </LegalListItem>
          <LegalListItem>
            We do not currently collect location data, contacts, or device
            identifiers in the frontend.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="4. How Information Is Used">
        <ul className="space-y-2 list-none">
          <LegalListItem>
            To operate your account: authenticate you, keep you logged in, and
            show your profile (name, email, join date, avatar).
          </LegalListItem>
          <LegalListItem>
            To provide core features: Aura Points totals, streak and calendar
            tracking, game history, and level progression such as your current
            level name.
          </LegalListItem>
          <LegalListItem>
            To let you personalise your experience: updating your display name
            and uploading a profile avatar.
          </LegalListItem>
          <LegalListItem>
            To remember your interface preference (light or dark theme).
          </LegalListItem>
          <LegalListItem>
            We do not use your data for advertising, and we do not sell it.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="5. Data Storage and Security">
        <p>
          Account and activity data are stored on the Service's backend
          database, hosted by a cloud provider. The frontend is a static web
          application and stores only the items described above in your
          browser's localStorage.
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            Passwords are handled by the backend authentication flow and are
            never stored in the browser.
          </LegalListItem>
          <LegalListItem>
            No system is perfectly secure. Please use a unique password for
            UpScroll and do not share your login credentials.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="6. Third-Party Services and Integrations">
        <ul className="space-y-2 list-none">
          <LegalListItem>
            <strong>Hosting:</strong> the backend API runs on a hosted cloud
            service (configured via <code>VITE_API_BASE_URL</code>; the current
            default is <code>brain-backend-3.onrender.com</code>). Requests
            containing your account and activity data are sent to that host.
          </LegalListItem>
          <LegalListItem>
            <strong>Icons:</strong> the interface uses the open-source
            lucide-react icon library. It does not send your data anywhere.
          </LegalListItem>
          <LegalListItem>
            The current codebase contains no third-party analytics, advertising
            SDKs, or social login integrations. If any are added in the future,
            this policy will be updated.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="7. Cookies, localStorage and Similar Technologies">
        <p>
          UpScroll does not currently set tracking cookies. Instead, it uses
          your browser's localStorage for the following entries:
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            <code>token</code> — your authentication token, so you stay logged
            in.
          </LegalListItem>
          <LegalListItem>
            <code>username</code>, <code>email</code>, <code>avatarUrl</code>,{" "}
            <code>joinedAt</code> — cached profile details shown in the
            navigation bar and Dashboard.
          </LegalListItem>
          <LegalListItem>
            <code>theme</code> — your light/dark preference.
          </LegalListItem>
        </ul>
        <p>
          You can clear these entries at any time via your browser settings or
          by logging out (which removes the account entries). Clearing them will
          log you out and reset your theme preference.
        </p>
      </LegalSection>

      <LegalSection title="8. Data Sharing and Retention">
        <ul className="space-y-2 list-none">
          <LegalListItem>
            Your data is shared only with the backend that operates the Service.
            We do not sell your personal information.
          </LegalListItem>
          <LegalListItem>
            Your profile name and avatar are displayed within your own Dashboard
            and in the navigation bar when you are logged in.
          </LegalListItem>
          <LegalListItem>
            We retain your account and activity data for as long as your account
            exists so your streaks and history remain accurate.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="9. User Rights and Privacy Choices">
        <p>
          Depending on where you live, you may have rights to access, correct,
          or delete your personal information, and to object to or restrict
          certain processing.
        </p>
        <ul className="space-y-2 list-none">
          <LegalListItem>
            <strong>In-app controls:</strong> you can update your display name
            and avatar from your Dashboard, and log out to clear stored login
            data from the browser.
          </LegalListItem>
          <LegalListItem>
            <strong>Browser controls:</strong> clearing site data in your
            browser removes the localStorage entries described above.
          </LegalListItem>
          <LegalListItem>
            <strong>Other requests:</strong> for access, correction, or deletion
            requests, contact the UpScroll team.
          </LegalListItem>
        </ul>
      </LegalSection>

      <LegalSection title="10. Contact Information and Policy Updates">
        <p>
          We may update this policy as the Service changes. Updates will be
          posted on this page with a new "Last updated" date. Material changes
          may also be announced in the app.
        </p>
        <p>
          Questions about this policy or how your data is handled can be sent to
          the UpScroll team.
        </p>
        <p>
          See also our{" "}
          <a
            href="/terms"
            className="text-indigo-600 dark:text-cyan-400 font-semibold hover:underline"
          >
            Terms of Service
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
