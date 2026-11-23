import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";

const CONTACT = "muhammad.talha@klarus.io";
const UPDATED = "17 November 2026";

function Shell({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
    return (
        <>
            <PageMeta title={title} description={description} />
            <section className="pt-150 pb-120">
                <div className="container" style={{ maxWidth: 820 }}>
                    <h1 className="fw-500 mb-3">{title}</h1>
                    <p className="mb-5" style={{ opacity: 0.7 }}>Last updated: {UPDATED}</p>
                    <div className="legal-body" style={{ lineHeight: 1.7 }}>{children}</div>
                    <p className="mt-5">
                        <Link to="/">← Back to home</Link>
                    </p>
                </div>
            </section>
        </>
    );
}

const H = ({ children }: { children: React.ReactNode }) => <h2 className="h5 mt-5 mb-2">{children}</h2>;

export function PrivacyPage() {
    return (
        <Shell title="Privacy Policy" description="How Talha Speaks AI (klarus.io) collects, uses and protects your information when you verify your YouTube subscription to unlock free resources.">
            <p>
                This policy applies to the website <Link to="/">klarus.io</Link> and its Google sign-in feature (“Talha Speaks AI”, operated by Muhammad Talha). The site offers free resources such as prompts, templates, roadmaps and guides. To unlock copying and downloads, visitors confirm that they subscribe to the Talha Speaks AI YouTube channel. This policy explains what we collect and why.
            </p>

            <H>What we collect</H>
            <ul>
                <li><strong>Your Google account name and email address</strong>, provided by Google when you sign in.</li>
                <li><strong>Which resource you unlocked</strong> and when (one record per email and resource).</li>
                <li><strong>Your subscription status</strong> to our channel. We read your list of subscriptions once, only to check whether you subscribe to the Talha Speaks AI channel. We do not store the list.</li>
            </ul>

            <H>Google user data and YouTube API Services</H>
            <p>
                We request the <code>youtube.readonly</code> scope together with basic profile information (email and name). The scope is used for a single purpose: to confirm that your account subscribes to our channel. Access tokens are used during sign-in only and are never stored or shown to the browser. We do not modify your YouTube account, post, like or subscribe on your behalf.
            </p>
            <p>
                Our use of information received from Google APIs adheres to the{" "}
                <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements. By using the verification feature you also agree to be bound by the{" "}
                <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>, and Google’s{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> applies to data handled by Google. You can revoke our access at any time at{" "}
                <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noopener noreferrer">security.google.com/settings/security/permissions</a>.
            </p>

            <H>How we use it</H>
            <ul>
                <li>To unlock the resource you asked for and remember that you are verified for 30 days (a signed cookie in your browser).</li>
                <li>To send you a welcome / confirmation email after you unlock a resource.</li>
                <li>To email you when we publish a new YouTube video. Every such email has an unsubscribe link, and you can opt out at any time.</li>
            </ul>
            <p>We do not sell your data, share it for advertising, or use it to train AI models.</p>

            <H>Who we share data with</H>
            <p>
                We do not sell, rent or trade your data, and we do not disclose Google user data to anyone except the service providers listed below, which process it only to run this site for us, or where required by law. Google user data is never used for advertising, never transferred to data brokers, and never read by people except to provide support you ask for, for security, or to comply with law.
            </p>

            <H>Where it is stored and who processes it</H>
            <p>
                Entries are stored in a database hosted by Supabase. The website runs on Vercel. Emails are sent from our own Microsoft 365 mailbox. These providers process data only on our behalf.
            </p>

            <H>How we protect it</H>
            <p>
                All traffic uses HTTPS. Entries sit in a database that is not publicly accessible and can be read only by the site administrator through an authenticated dashboard. Secrets and access tokens are kept on the server and are never sent to your browser. Mailbox credentials are stored encrypted.
            </p>

            <H>Retention, deletion and your rights</H>
            <p>
                We keep your entry for as long as the resource programme runs, and delete it when you ask. To see, correct or delete your data, or to stop receiving emails, write to{" "}
                <a href={`mailto:${CONTACT}`}>{CONTACT}</a> from the email address you signed in with, or use the unsubscribe link in any email. We delete the data within 30 days of a verified request. Unsubscribing stops all announcement emails immediately.
            </p>

            <H>Children</H>
            <p>This site is not directed at children under 13, and we do not knowingly collect their data.</p>

            <H>Cookies</H>
            <p>We use only functional cookies to remember your verification and, for the administrator, sign-in. We do not use advertising cookies for this feature.</p>

            <H>Changes and contact</H>
            <p>
                We may update this policy; the date above shows the latest version. Questions: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
            </p>
        </Shell>
    );
}

export function TermsPage() {
    return (
        <Shell title="Terms of Service" description="Terms for using klarus.io and the free Talha Speaks AI resources unlocked by subscribing to the YouTube channel, including acceptable use and liability.">
            <p>By using klarus.io (“the site”) you agree to these terms.</p>

            <H>Free resources</H>
            <p>
                Prompts, templates, roadmaps, guides and links on the site are free. Some actions (copying, downloading, opening links) require confirming that you subscribe to the Talha Speaks AI YouTube channel. Subscribing is free and you can unsubscribe from the channel at any time.
            </p>

            <H>Use of the resources</H>
            <p>
                You may use the resources for your own personal and business work. You may not resell them as your own product, republish them as a competing collection, or use the site in a way that disrupts it or tries to bypass the verification.
            </p>

            <H>Sign-in and your data</H>
            <p>
                Verification uses Google sign-in with read-only YouTube access. How we handle your data is described in our <Link to="/privacy">Privacy Policy</Link>.
            </p>

            <H>Emails</H>
            <p>By verifying you may receive a confirmation email and notifications about new videos. You can unsubscribe from them at any time with the link in the email.</p>

            <H>No warranty</H>
            <p>
                The resources are provided “as is”, without warranties of any kind. Results such as job outcomes or business growth are not guaranteed. To the extent permitted by law, we are not liable for losses arising from use of the site or resources.
            </p>

            <H>Changes</H>
            <p>We may change the site, the resources or these terms at any time. Continued use means you accept the updated terms.</p>

            <H>Contact</H>
            <p><a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
        </Shell>
    );
}
