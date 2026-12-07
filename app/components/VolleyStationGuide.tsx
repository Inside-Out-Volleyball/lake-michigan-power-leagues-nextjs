import Image from "next/image";

const APP_STORE_URL = "https://apps.apple.com/us/app/volleystation-score/id1614399577";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.volleystation.refereemobile";
const VIDEO_URL = "https://drive.google.com/file/d/1bDsLb5LiiV95GofNt_HeLyWkGV7Zb6ke/view";
const SLIDES_URL = "https://docs.google.com/presentation/d/1n5iQfmkGCVMXi_rgc0eioqir_HVHA4NtOFvMuiur46s/preview";

type Step = {
  title: string;
  detail: string;
};

type Screenshot = {
  src: string;
  caption: string;
};

type Phase = {
  title: string;
  steps: Step[];
  screenshots: Screenshot[];
};

const phases: Phase[] = [
  {
    title: "Before the Match",
    steps: [
      { title: "Open the app", detail: "Tap “Try app”, then tap the blue circle at the bottom of the screen." },
      { title: "Scan the QR code", detail: "Select “Scan QR code”. Your referee will give you the code for the match." },
      { title: "Confirm rosters", detail: "Check that every player is there with the right jersey number." },
      { title: "Set lineups and liberos", detail: "Assign each starter to their court position, then pick the liberos." },
      { title: "Set colors, sides and captains", detail: "Change team colors and swap sides so the screen matches the court." },
      { title: "Enter the coin toss", detail: "Make sure the correct serving team is selected." },
      { title: "Start the match", detail: "Then put your liberos in." },
    ],
    screenshots: [
      { src: "/volleystation/scan-qr.webp", caption: "Scan QR code" },
      { src: "/volleystation/roster.webp", caption: "Confirm the roster" },
      { src: "/volleystation/lineup-coin-toss.webp", caption: "Lineups and coin toss" },
    ],
  },
  {
    title: "During the Match",
    steps: [
      { title: "Tap “Serve”", detail: "Do this when the referee whistles for serve." },
      { title: "Assign the point", detail: "When the rally ends, wait for the referee’s decision, then give the point to the winning team. You don’t need to record how the point was scored, even though the training materials show it." },
      { title: "Substitutions", detail: "Tap the number going out, then the number going in." },
      { title: "Libero in and out", detail: "Works the same way: tap the number going out, then the number going in." },
      { title: "Replacing the captain", detail: "If the captain comes off for a substitute or libero, the app asks you to designate a new one. Select the player and confirm." },
      { title: "Timeouts",detail: "Tap “Time out” and choose the team that called it." },
      { title: "Cards and injuries", detail: "Tap “Sanction” or “Exceptional sub. / Injury” and follow the prompts." },
      { title: "End of each set", detail: "Check that everything is correct, tap “End set”, then enter the lineups for the next set." },
    ],
    screenshots: [
      { src: "/volleystation/serve.webp", caption: "Tap Serve" },
      { src: "/volleystation/assign-point.webp", caption: "Assign the point" },
    ],
  },
  {
    title: "End of the Match",
    steps: [
      { title: "Check the match", detail: "Make sure the final set and score are entered correctly." },
      { title: "Collect signatures", detail: "Tap the signature buttons for both the scorer and the referee." },
      { title: "End the match", detail: "Tap “End match”. This is permanent, and no changes can be made afterwards." },
      { title: "Look for the green dot", detail: "It confirms the match data is being sent." },
    ],
    screenshots: [{ src: "/volleystation/signatures.webp", caption: "Sign, then end the match" }],
  },
];

const faqs: { question: string; answer: string; screenshot?: Screenshot }[] = [
  {
    question: "I made a mistake, or the referee changed the call",
    answer:
      "Tap “Undo last action” and confirm. You can undo several actions one at a time, then enter them again in the correct order.",
    screenshot: { src: "/volleystation/undo.webp", caption: "Undo last action" },
  },
  {
    question: "I really messed up and undo isn’t enough",
    answer:
      "Tap the score to open manual changes. From there you can change the score, rotation, serving team, and substitutions or libero entries.",
    screenshot: { src: "/volleystation/manual-changes.webp", caption: "Manual changes" },
  },
  {
    question: "The phone died",
    answer: "Get another phone, scan the QR code from the referee again, and tap “Continue match”.",
  },
  {
    question: "The app crashed",
    answer: "Don’t panic. Your data is saved. Just reopen the app.",
  },
  {
    question: "The teams aren’t showing up",
    answer: "Wait 3–5 minutes for the match data to load, then try again.",
  },
  {
    question: "A player is missing from the roster",
    answer:
      "Before the match, tap “Add player” on the roster screen. During the match, tap the roster icon and then “Add player”. You only need to enter the jersey number.",
  },
  {
    question: "A player’s jersey number is wrong",
    answer:
      "Before the match, tap the pencil icon next to the player on the roster screen, correct the number and save the roster. Fix it in AES too, so it’s right next time.",
  },
  {
    question: "A player wears number 0",
    answer: "Enter that player as number 99 or 88 instead.",
  },
  {
    question: "Do we still need a libero tracker?",
    answer:
      "The app replaces the libero tracking sheet, but the libero tracker should sit next to the scorer and help call out libero entries and substitutions.",
  },
];

const cardClass = "bg-white border-2 border-orange-200 rounded-xl shadow-lg p-6 md:p-8";
const headingClass = "text-3xl font-bold text-orange-900 mb-4";
const primaryButtonClass =
  "inline-block px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold text-center";
const secondaryButtonClass =
  "inline-block px-6 py-3 border-2 border-orange-600 text-orange-700 rounded-lg hover:bg-orange-50 transition-colors font-semibold text-center";

function ExternalLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function PhoneScreenshot({ src, caption }: Screenshot) {
  return (
    <figure className="w-full max-w-52">
      <Image
        src={src}
        alt={`VolleyStation Score screen: ${caption}`}
        width={600}
        height={1185}
        sizes="208px"
        className="w-full h-auto rounded-lg border border-gray-200 shadow-md"
      />
      <figcaption className="mt-2 text-center text-sm text-gray-600">{caption}</figcaption>
    </figure>
  );
}

export default function VolleyStationGuide() {
  return (
    <div className="space-y-6">
        <section className={cardClass}>
          <h2 className={headingClass}>VolleyStation Score</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The power leagues are now using the VolleyStation Score app instead of the paper scoresheet. Every player,
            coach and scorekeeper should download it and learn the basics before their first work assignment.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <ExternalLink href={APP_STORE_URL} className={primaryButtonClass}>
              Download for iPhone
            </ExternalLink>
            <ExternalLink href={GOOGLE_PLAY_URL} className={primaryButtonClass}>
              Download for Android
            </ExternalLink>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-3">
            <ExternalLink href={VIDEO_URL} className={secondaryButtonClass}>
              Watch the Training Video
            </ExternalLink>
            <ExternalLink href={SLIDES_URL} className={secondaryButtonClass}>
              View the Training Slides
            </ExternalLink>
          </div>
        </section>

        <section className={cardClass}>
          <h2 className={headingClass}>Get Ready</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed">
            <li>Make sure your team’s roster and jersey numbers are correct in AES.</li>
            <li>Download the app before you arrive. Some facilities may provide a scoring device, but most will not, so bring a charged phone.</li>
            <li>Put your phone on Do Not Disturb while you are scoring.</li>
            <li>Have your libero tracker sit next to the scorer and call out libero entries and substitutions.</li>
          </ul>
        </section>

        {phases.map((phase) => (
          <section key={phase.title} className={cardClass}>
            <h2 className={headingClass}>{phase.title}</h2>
            <ol className="space-y-3 text-gray-700 leading-relaxed">
              {phase.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-600 text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p>
                    <span className="font-bold text-orange-800">{step.title}.</span> {step.detail}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap justify-center gap-6">
              {phase.screenshots.map((screenshot) => (
                <PhoneScreenshot key={screenshot.src} {...screenshot} />
              ))}
            </div>
          </section>
        ))}

        <section className={cardClass}>
          <h2 className={headingClass}>FAQ</h2>
          <div className="divide-y divide-orange-100">
            {faqs.map((faq) => (
              <details key={faq.question} className="py-3">
                <summary className="cursor-pointer font-bold text-orange-800">{faq.question}</summary>
                <p className="mt-2 text-gray-700 leading-relaxed">{faq.answer}</p>
                {faq.screenshot && (
                  <div className="mt-4 flex justify-center">
                    <PhoneScreenshot {...faq.screenshot} />
                  </div>
                )}
              </details>
            ))}
          </div>
        </section>
    </div>
  );
}
