import Link from 'next/link';
import LegalPage from '../../components/goodsprout/LegalPage';
import { CONTACT_EMAIL } from '../../utils/site';

export default function GoodsproutPrivacy() {
    return (
        <LegalPage
            title="Privacy Policy"
            description="Goodsprout is free, with no account, no ads and no data selling. Your journal, habits and voice notes stay encrypted on your phone. Read the full privacy policy."
            path="/goodsprout/privacy"
            effective="December 8, 2026"
            summary={
                <p>
                    <strong>The short version:</strong> Goodsprout is free and has no account and no ads. Your journal,
                    habits and voice notes are stored encrypted on your own phone, and we never see them. The only thing
                    the app can send is a few anonymous usage counts, which you can switch off in Settings.
                </p>
            }
        >
            <p>
                Goodsprout is made by KIS Studios (Kevin Sajan), based in Toronto, Ontario, Canada. In this policy,
                &quot;we&quot; and &quot;us&quot; mean KIS Studios.
            </p>

            <h2>What stays on your device</h2>
            <p>
                Everything you write, record or choose in Goodsprout stays on your phone: your gratitude, self-kindness and
                green action entries, mood check-ins, voice notes and their text, the habits you are building or quitting
                and your progress on them, your chosen guide and look, reminder time, reading progress and other settings.
                This data is kept in an encrypted database whose key is held in your phone&apos;s secure storage (Android
                Keystore or iOS Keychain). It is not sent to us or to anyone else.
            </p>
            <p>
                The guides (Maya, Nana June and Grandpa Hari) are characters whose words are pre-written. They don&apos;t
                read your journal, and nothing you write or say is sent to an AI service.
            </p>

            <h2>Voice notes and the microphone</h2>
            <p>
                Goodsprout asks for microphone access the first time you record a voice note, and only uses the microphone
                while you are recording. It never records in the background. Each recording is encrypted with its own key,
                kept in your phone&apos;s secure storage, and is never uploaded.
            </p>
            <p>
                On phones that support it (Android 13 and newer, and iPhone), &quot;Turn into text&quot; uses your
                phone&apos;s built-in speech recognition in offline mode, so the audio is processed on the phone and is not
                sent to us, Google or Apple. Your phone may first ask you to download a speech language pack from Google or
                Apple. That download is handled by your phone&apos;s system, not by Goodsprout.
            </p>

            <h2>Home-screen widget</h2>
            <p>
                The optional Android widget shows today&apos;s check-in, your plant, the day&apos;s Earth win and how many
                habits you have done today. It shows counts only, never your habit names or your words, because a home
                screen can be seen by others.
            </p>

            <h2>What we collect</h2>
            <p>
                We never collect your journal, voice notes, habits, name, email, contacts or location. Goodsprout has no
                sign-up, no advertising SDKs, no advertising ID and no device ID. We never sell data.
            </p>

            <h2>Anonymous usage counts</h2>
            <p>
                To learn whether Goodsprout actually helps people come back, the app can send a few anonymous usage counts
                to{' '}
                <a href="https://aptabase.com/legal/privacy" target="_blank" rel="noopener noreferrer">Aptabase</a>, a
                privacy-first analytics service. These are events such as &quot;app opened&quot;, &quot;check-in
                done&quot;, &quot;card shared&quot; and &quot;reflection opened&quot;, with a few plain details: which steps
                a check-in included (yes or no), the week you first opened the app, how many days ago that was (capped at
                90), your answer to the one-time &quot;do you feel more hopeful?&quot; question if you answer it, and your
                phone&apos;s operating system and app version.
            </p>
            <p>
                Usage counts never include your words, voice, mood, habit names, name, device ID or advertising ID. Each app
                launch gets a new random session number that the app never stores. Like any internet request,
                Aptabase&apos;s servers see your IP address in order to receive the count; Aptabase says it only uses it in
                memory and never stores it.
                You can switch usage counts off at any time in Settings under &quot;Share anonymous usage counts&quot;.
            </p>

            <h2>Optional tips</h2>
            <p>
                Goodsprout is free, and nothing in it is locked. If tips are offered in your version of the app, you can
                choose to leave one in Settings under Support Goodsprout. Payment is handled entirely by Google Play (or the
                Apple App Store), under its own privacy policy. The app only learns that a tip went through. Google or Apple
                give us the usual order details they share with sellers (such as the order number, the tip and the date),
                which we use only for accounting and refunds. A tip never unlocks anything and is not linked to your journal.
            </p>

            <h2>Backups and exports</h2>
            <p>
                You can create an encrypted backup of your entries, habits and chosen guide. Backups are sealed with a
                recovery key that only you hold, and are saved only where you choose (for example your Files app or Google
                Drive) through your phone&apos;s share sheet. We never receive these files. If you lose your recovery key,
                we cannot open an encrypted backup for you.
            </p>
            <p>
                You can also export your journal as a plain text or JSON file. Exports are <strong>not</strong> encrypted,
                so anyone who can open the file can read it. Voice notes are not included in backups or exports yet; they
                stay on your phone.
            </p>

            <h2>Reminders</h2>
            <p>Daily reminders are scheduled on your phone as local notifications. No server is involved.</p>

            <h2>Support resources</h2>
            <p>
                If an entry suggests you may be having a hard time, Goodsprout shows a support card with crisis resources.
                This check happens entirely on your device and is never reported to anyone. Goodsprout is not a medical or
                mental health service.
            </p>

            <h2>Links to other sites</h2>
            <p>
                Earth wins, Learn topics and habit support pages link to their sources. Those sites open in your browser and
                have their own privacy policies.
            </p>

            <h2>Deleting your data</h2>
            <p>
                You can delete individual entries in the app, or use Settings to delete every entry, voice note, habit and
                setting on your phone at once. Uninstalling Goodsprout, or clearing its storage in your phone&apos;s settings,
                also deletes all of its data from your device. Anonymous usage counts can&apos;t be linked back to you, so
                there is nothing in them for us to find or delete.
            </p>

            <h2>Children</h2>
            <p>Goodsprout is intended for adults aged 18 and over and is not directed at children.</p>

            <h2>Changes</h2>
            <p>
                If this policy changes, we will update this page and the effective date above. Material changes will also be
                noted in the app&apos;s release notes.
            </p>

            <h2>Contact</h2>
            <p>
                Questions or requests: email <a href={`mailto:${CONTACT_EMAIL}?subject=Goodsprout%20privacy`}>{CONTACT_EMAIL}</a>.
                See also our <Link href="/goodsprout/terms">Terms of Service</Link>.
            </p>
        </LegalPage>
    );
}
