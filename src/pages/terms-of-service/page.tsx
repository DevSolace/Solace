import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type LogoProps = {
  className?: string;
  title?: string;
};

const DEFAULT_ACCENT = "#8B9D83";
const DEFAULT_ACCENT_DARK = "#6B7D63";

const clamp = (n: number, min = 0, max = 255) => Math.max(min, Math.min(max, n));

const darkenHex = (hex: string, amount = 0.18) => {
  const h = hex.replace("#", "");
  if (h.length !== 6) return hex;

  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);

  const rr = clamp(Math.round(r * (1 - amount)));
  const gg = clamp(Math.round(g * (1 - amount)));
  const bb = clamp(Math.round(b * (1 - amount)));

  const toHex = (v: number) => v.toString(16).padStart(2, "0");
  return `#${toHex(rr)}${toHex(gg)}${toHex(bb)}`;
};

function SolaceLogo({ className = '', title = 'Solace Egypt' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 268.688 268.687"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      <path
        d="M134.344 0C59.917 0 0 59.917 0 134.344s59.917 134.344 134.344 134.344 134.344-59.917 134.344-134.344S208.77 0 134.344 0zm0 32.766h0c3.576 0 6.475 2.889 6.525 6.453l.025.002v.002c0 .028-.01.057-.01.084.001.016 0 .016 0 .039l-2.5 31.973v.002c0 .002-.012.071-.012.105v.02l-.02-.002c-.044 1.222-.511 2.217-1.242 2.867-.767.682-1.771 1.012-2.768 1.012s-2-.33-2.768-1.012c-.732-.65-1.198-1.646-1.242-2.867l-.023.002v-.002c0-.052-.01-.121-.01-.123v-.002l-2.5-31.973c-.01-.062-.01-.089-.01-.105v-.016-.002-.002l.025-.002c.05-3.564 2.949-6.453 6.525-6.453zM63.791 59.25h0 0c1.906.001 3.803.733 5.266 2.166 0-.002.023-.018.023-.018v.002.004.002h0v.002h0v.002h0v.002h0v.002h0v.002a4.51 4.51 0 0 1 .064.084L89.277 86.58l.076.094v.002.002.002l-.014.012h0c.824.893 1.198 1.92 1.141 2.893-.06 1.025-.535 1.969-1.24 2.674s-1.649 1.18-2.674 1.24c-.973.057-2-.316-2.893-1.141l-.012.01-.01-.006v-.002l-.082-.066-25.084-20.133-.082-.066v-.002-.002h0l-.01-.004v-.002-.002-.002s.01-.01.014-.016v-.002-.002c-2.886-2.946-2.882-7.681.041-10.604a7.52 7.52 0 0 1 5.33-2.207zm141.076.498c1.802 0 3.606.688 4.981 2.063 2.75 2.75 2.75 7.209 0 9.959l-25.084 20.133c-3.339 3.339-8.347-1.669-5.008-5.008l20.133-25.084a7.02 7.02 0 0 1 4.978-2.062zm-70.523 28.955c24.142 0 43.842 19.7 43.842 43.842s-19.7 43.842-43.842 43.842-43.842-19.7-43.842-43.842 19.7-43.842 43.842-43.842zm0 12.084a31.67 31.67 0 0 0-31.76 31.758 31.67 31.67 0 0 0 31.76 31.76 31.67 31.67 0 0 0 31.758-31.76c0-17.611-14.146-31.758-31.758-31.758zm-94.295 24.205h.01l.02.002.105.012.035.004h.41v.045l31.527 3.451c.07.008.106.011.119.012v.002c1.214.066 2.206.529 2.854 1.258.682.767 1.012 1.771 1.012 2.768s-.33 2-1.012 2.768c-.647.728-1.64 1.192-2.854 1.24v.018h-.01 0a3.38 3.38 0 0 1-.118.014l-31.527 3.451v.043h-.393l-.053.006-.105.012c-.019.002-.018-.028-.019-.033-4.119-.042-7.461-3.389-7.461-7.518s3.342-7.477 7.461-7.52zm188.576 0h0c.01 0 .01.029.01.033 4.118.043 7.459 3.391 7.459 7.52s-3.341 7.476-7.459 7.52v.033c-.023-.001-.057-.006-.127-.014l-.035-.004h-.412v-.045l-31.527-3.451c-.07-.008-.106-.011-.119-.012v-.002c-1.214-.066-2.204-.53-2.851-1.258-.682-.767-1.014-1.771-1.014-2.768s.332-2 1.014-2.768c.647-.728 1.638-1.192 2.851-1.24v-.018l.124-.014 31.527-3.451v-.045h.412l.035-.004.113-.014zm-188.592.139l-.4.359h.361v-.002l.039-.357zm188.619 0l.037.359v.002h.363zm-189.019.393v.004c.018-.001.035-.003.053-.004zm189.348 0l.07.004v-.004zM39.633 139.561v.006c0 0 .036 0 .086 0-.026-.001-.054-.004-.08-.006zm189.418.002c-.022.002-.046.003-.068.004h.072zm-189.42.035l.402.361-.039-.359v-.002c-.136 0-.344 0-.363 0zm189.059.002a22.8 22.8 0 0 1-.037.359l.398-.359h-.361zM79.461 177.418c2.754-.048 5.515.132 8.252.547 7.537 1.141 14.255 3.87 20.486 6.379 4.693 1.89 9.141 3.671 13.496 4.762 4.091 1.024 8.326 1.509 12.543 1.436l.106-.002.106.002a48.3 48.3 0 0 0 12.543-1.436c4.355-1.09 8.803-2.872 13.496-4.762 6.231-2.509 12.947-5.238 20.484-6.379a50.04 50.04 0 0 1 31.938 5.873 6.042 6.042 0 1 1-5.941 10.521c-7.23-4.082-15.976-5.692-24.185-4.449-5.714.865-11.58 3.145-17.781 5.643-4.678 1.884-9.631 3.91-15.076 5.273-5.089 1.274-10.336 1.871-15.582 1.789-5.246.082-10.495-.515-15.584-1.789-5.445-1.363-10.396-3.389-15.074-5.273-6.201-2.497-12.068-4.778-17.781-5.643-8.21-1.243-16.957.367-24.187 4.449a6.042 6.042 0 0 1-5.94-10.521c7.231-4.083 15.422-6.277 23.684-6.42zm3.721 30.313a47.95 47.95 0 0 1 2.834.063c7.966.412 15.302 2.748 22.051 5.283 4.883 1.835 9.36 3.709 13.674 4.824a45.32 45.32 0 0 0 12.451 1.424l.152-.004.15.004a45.33 45.33 0 0 0 12.453-1.424c4.314-1.115 8.791-2.99 13.674-4.824 6.749-2.535 14.085-4.871 22.051-5.283a47.99 47.99 0 0 1 2.836-.062c3.336.026 6.02 2.752 5.994 6.088s-2.752 6.02-6.088 5.994c-.707-.005-1.414.01-2.119.047-5.955.308-12.126 2.16-18.426 4.527-4.572 1.718-9.434 3.798-14.898 5.211-5.096 1.318-10.364 1.919-15.627 1.801-5.263.118-10.532-.483-15.629-1.801-5.465-1.413-10.327-3.493-14.898-5.211-6.3-2.367-12.471-4.22-18.426-4.527-.703-.036-1.41-.052-2.121-.047-3.336.025-6.061-2.66-6.086-5.996s2.661-6.062 5.998-6.086z"
        fill="currentColor"
      />
    </svg>
  );
}

function Section({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
      <h2 className="text-xl sm:text-2xl font-serif text-[#2C2C2C] mb-4">{title}</h2>
      <div className="space-y-4 text-[#5A5A5A] leading-relaxed">{children}</div>
    </div>
  );
}

export default function TermsOfService() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const accent = useMemo(() => DEFAULT_ACCENT, []);
  const accentDark = useMemo(() => darkenHex(DEFAULT_ACCENT, 0.2) || DEFAULT_ACCENT_DARK, []);

  return (
    <div
      className="min-h-screen bg-white"
      style={
        {
          ["--accent" as any]: accent,
          ["--accentDark" as any]: accentDark
        } as any
      }
    >
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <SolaceLogo className="h-10 sm:h-12 w-auto text-[color:var(--accent)]" />
            <span className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-[#2C2C2C]">
              &nbsp;Solace Egypt
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors"
            >
              Home
            </Link>
            <Link
              to="/programme-overview"
              className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors"
            >
              Programme
            </Link>
            <Link
              to="/packages"
              className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors"
            >
              Packages
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors"
            >
              About
            </Link>
            <Link
              to="/egypt-guide"
              className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors"
            >
              Egypt Guide
            </Link>
            <Link
              to="/faq"
              className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors"
            >
              FAQ
            </Link>
            <Link
              to="/apply"
              className="bg-[color:var(--accent)] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[color:var(--accentDark)] transition-colors whitespace-nowrap"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-[#2C2C2C] p-2">
            <i className={`${isMenuOpen ? "ri-close-line" : "ri-menu-line"} text-2xl`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-3 space-y-1">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3"
              >
                Home
              </Link>
              <Link
                to="/programme-overview"
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3"
              >
                Programme
              </Link>
              <Link
                to="/packages"
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3"
              >
                Packages
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3"
              >
                About
              </Link>
              <Link
                to="/egypt-guide"
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3"
              >
                Egypt Guide
              </Link>
              <Link
                to="/faq"
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3"
              >
                FAQ
              </Link>
              <Link
                to="/apply"
                onClick={() => setIsMenuOpen(false)}
                className="block bg-[color:var(--accent)] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[color:var(--accentDark)] transition-colors text-center mt-3"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 sm:pt-40 pb-10 sm:pb-14 bg-[#FDFBF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] leading-tight mb-4">
            Terms of Service
          </h1>
          <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed max-w-3xl mx-auto">
            <span className="text-sm">Last updated: 03/02/2026</span>
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-[#F0F4ED] rounded-2xl p-6 sm:p-8 border-l-4 border-[color:var(--accent)] mb-8">
            <p className="text-[#2C2C2C] font-medium leading-relaxed">
              By applying to, enrolling in, or participating in any programme, service, or activity offered by Solace
              Egypt, you confirm that you have read, understood, and agree to these Terms & Conditions.
            </p>
            <p className="text-sm text-[#5A5A5A] mt-3 leading-relaxed">
              These Terms are intended to be read together with the information shown on our website, your application
              form, and any programme specific details we provide before confirmation. If anything is unclear, contact us
              before you apply or pay.
            </p>
          </div>

          <div className="space-y-8">
            <Section title="1. Nature of Services">
              <p>
                Solace Egypt provides educational coordination, accommodation coordination, logistical support, and
                cultural facilitation services for students studying Arabic and Qur’an in Egypt. In plain terms, we help
                you plan and arrange your experience, connect you to relevant third party providers, and support you with
                onboarding and practical guidance.
              </p>
              <p>
                Solace Egypt is not a travel agency, medical provider, insurer, security service, or legal authority.
                Where we recommend, introduce, or coordinate third parties, we do so as a facilitator. You are entering
                into separate arrangements with any third party provider (such as accommodation, transport, teachers, or
                venues) and those providers may have their own terms.
              </p>
              <p>
                We may also provide general information about Egypt and living arrangements, but this does not constitute
                legal advice, medical advice, immigration advice, or professional counselling. You remain responsible for
                verifying that any arrangement suits your needs and complies with your personal circumstances.
              </p>
            </Section>

            <Section title="2. Assumption of Risk">
              <p>
                You acknowledge and accept that participation in programmes in Egypt involves inherent risks. These can
                include travel related risks, health risks, accidents or injuries, crime or theft, political, social, or
                environmental conditions, transportation incidents, and acts or omissions of third parties.
              </p>
              <p>
                By participating, you voluntarily assume full responsibility for all risks, known and unknown, associated
                with your travel, stay, and activities in Egypt. This includes risk arising from choices you make, places
                you visit, and the conduct of other participants or providers.
              </p>
              <p>
                You are responsible for taking sensible precautions, including securing valuables, following local laws,
                checking official travel guidance, and obtaining any insurance you consider appropriate. If you have any
                medical conditions, mobility constraints, or safeguarding needs, you must inform us as part of your
                application so we can advise whether the programme is suitable and what additional steps may be needed.
              </p>
            </Section>

            <Section title="3. Limitation of Liability">
              <p>
                To the maximum extent permitted by law, Solace Egypt, its founders, team members, volunteers, partners,
                and affiliates shall not be held liable for personal injury, illness, disability, or death, loss, theft,
                or damage to personal property, or delays, cancellations, or changes to programmes.
              </p>
              <p>
                We are also not liable for the actions or negligence of third party providers (including accommodation,
                transport, teachers, or venues). Where we assist you, our role is logistical and supportive rather than
                supervisory. You acknowledge that we do not control how third parties perform their services.
              </p>
              <p>
                Nothing in these Terms excludes or limits liability that cannot be excluded under applicable law,
                including liability for death or personal injury caused by negligence where such exclusion is prohibited,
                or for fraud. Any liability that does exist (to the extent it is legally permitted) is limited to the
                amount you paid directly to Solace Egypt for the relevant programme services.
              </p>
            </Section>

            <Section title="4. Medical Responsibility">
              <p>
                You confirm that you are medically fit to travel and participate. You are responsible for your own
                medical insurance and any required vaccinations, medications, or medical equipment. Solace Egypt does not
                provide medical insurance and does not provide medical advice.
              </p>
              <p>
                If you become ill or injured, we may assist with practical logistical support, such as helping you locate
                medical facilities, assisting with transport arrangements, or contacting emergency contacts where
                appropriate. However, we bear no financial or legal responsibility for medical treatment, outcomes,
                diagnosis, or the actions of medical professionals.
              </p>
              <p>
                You must disclose relevant medical conditions and accessibility needs during the application process.
                Failure to disclose material information may affect safety planning and may result in refusal, removal,
                or inability to continue participation.
              </p>
            </Section>

            <Section title="5. Accommodation & Third Party Services">
              <p>
                Accommodation, classes, transport, excursions, and other services may be provided by independent third
                parties. Solace Egypt does not own or control these providers, is not liable for their conduct, safety
                standards, or service quality, and acts solely as a coordinator where applicable.
              </p>
              <p>
                We aim to choose providers with appropriate experience and local credibility, but you accept that service
                standards, cultural norms, and infrastructure may differ from what you are used to. Any disputes arising
                from third party services are primarily between you and the provider.
              </p>
              <p>
                Where we collect funds for accommodation or services that are passed to third parties, we will make
                reasonable efforts to clarify what is included, what is excluded, and what is refundable or
                non-refundable. Certain deposits or fees may be non-refundable due to third party policies.
              </p>
            </Section>

            <Section title="6. Behaviour & Conduct">
              <p>
                You agree to respect local laws, customs, and cultural norms. You also agree to conduct yourself in a
                manner consistent with Islamic etiquette and community values, and to follow programme guidelines and
                safety instructions provided by Solace Egypt or applicable third parties.
              </p>
              <p>
                Conduct that is disruptive, unsafe, unlawful, harassing, threatening, or damaging to others or to the
                reputation of the programme may result in removal. Solace Egypt reserves the right to remove any
                participant from the programme without refund where behaviour endangers themselves, others, or the
                programme’s standing.
              </p>
              <p>
                Where removal is required, you remain responsible for your own onward travel, accommodation, and related
                costs. We may assist with practical arrangements but we are not obliged to provide alternative
                accommodation or reimburse expenses.
              </p>
            </Section>

            <Section title="7. No Guarantees">
              <p>
                Solace Egypt makes no guarantees regarding educational outcomes, language proficiency levels, personal or
                spiritual development, or visa approvals or immigration decisions. Results vary based on individual
                effort, attendance, study habits, prior knowledge, and external factors such as teacher availability and
                timetable constraints.
              </p>
              <p>
                We may provide recommendations for study approach, resources, and routines, but any progress or outcome
                remains your responsibility. Where assessments or placements are done by third party teachers or
                institutes, their decisions are outside our control.
              </p>
              <p>
                Any examples or testimonials you see are illustrative only and do not create a promise of similar
                outcomes. You agree not to rely on informal statements as guarantees, and to request written clarification
                if you need to rely on a specific feature or inclusion.
              </p>
            </Section>

            <Section title="8. Programme Changes">
              <p>
                Solace Egypt reserves the right to adjust schedules, locations, instructors, accommodation arrangements,
                or activities where necessary. This can occur due to provider availability, local conditions, safety
                considerations, or operational improvements.
              </p>
              <p>
                We also reserve the right to cancel or postpone programmes due to circumstances beyond our control,
                including but not limited to travel disruptions, local restrictions, provider cancellations, or events
                that reasonably affect safety or feasibility.
              </p>
              <p>
                We will make reasonable efforts to communicate changes promptly and to offer suitable alternatives where
                feasible. Where an alternative is not feasible, any refund position will depend on what services have
                already been delivered and what third party costs are recoverable.
              </p>
            </Section>

            <Section title="9. Payments & Refunds">
              <p>
                Places are only confirmed upon payment. Payment terms, deadlines, and what is included will be provided
                before confirmation. You agree to pay any required amounts on time and to provide accurate billing
                information.
              </p>
              <p>
                Refunds, if applicable, are subject to programme specific policies. Certain costs may be non-refundable,
                including accommodation deposits, third party fees, or administrative costs already incurred. Where we
                can recover funds from third parties, we will make reasonable efforts to do so, but we cannot guarantee
                recoverability.
              </p>
              <p>
                If you cancel, you should notify us in writing as soon as possible. If a dispute arises, we encourage
                good-faith resolution first. Nothing in this section limits any statutory rights you may have under
                applicable UK consumer law where those rights apply and cannot be excluded.
              </p>
            </Section>

            <Section title="10. Media & Content">
              <p>
                You consent to the use of photos, videos, or testimonials captured during the programme for promotional
                purposes, unless you explicitly request otherwise in writing. This may include website, social media, or
                printed materials.
              </p>
              <p>
                If you do not wish to be included, you must notify us before participation and, where possible, remind
                staff or content creators on the ground. We will make reasonable efforts to respect your preference,
                though we cannot guarantee the exclusion of incidental background capture in public or group settings.
              </p>
              <p>
                You also agree not to publish content that misrepresents Solace Egypt, breaches privacy of other
                participants, or violates applicable law. Where concerns arise, we may request removal of content that
                is harmful, misleading, or unlawfully shared.
              </p>
            </Section>

            <Section title="11. Governing Law">
              <p>
                These Terms & Conditions are governed by the laws of England and Wales, unless otherwise stated. Any
                dispute or claim arising out of or in connection with these Terms shall be subject to the exclusive
                jurisdiction of the courts of England and Wales, except where mandatory consumer law provides otherwise.
              </p>
              <p>
                If any part of these Terms is found to be unlawful, invalid, or unenforceable, the remaining parts remain
                in full force and effect. We may update these Terms from time to time; the version in force is the one
                shown on this page at the time you apply or confirm participation.
              </p>
            </Section>

            <Section title="12. Acceptance">
              <p>
                By submitting your application and ticking the confirmation box, you confirm that you have read and
                understood these Terms & Conditions, you voluntarily accept all associated risks, and you release Solace
                Egypt from liability to the fullest extent permitted by law.
              </p>
            </Section>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "url(https://readdy.ai/api/search-image?query=islamic%20geometric%20pattern%20white%20minimal%20seamless%20tile%20arabesque%20design%20simple%20elegant%20line%20art%20vector%20style%20clean&width=400&height=400&seq=footerpattern001&orientation=squarish)",
            backgroundRepeat: "repeat",
            backgroundSize: "200px"
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative z-10">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <SolaceLogo className="h-10 w-auto text-[#FFFFFF]" />
                <span className="text-xl sm:text-2xl font-serif text-[#FDFBF7]">Solace Egypt</span>
              </div>
              <p className="text-base sm:text-xl md:text-2xl font-serif text-[#FDFBF7] leading-snug">
                Your trusted path to Arabic &amp; Qur&apos;an mastery in Cairo
              </p>
            </div>

            <div>
              <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">
                Programme
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/programme-overview"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    Overview
                  </Link>
                </li>
                <li>
                  <Link
                    to="/packages"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    Packages
                  </Link>
                </li>
                <li>
                  <Link
                    to="/apply"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    Apply Now
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">
                Resources
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/egypt-guide"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    Egypt Study Guide
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy-policy"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms-of-service"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">
                Connect
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/about"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <a
                    href="https://wa.me/message/FCKA446LLDR5H1"
                    className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors"
                  >
                    WhatsApp Support
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <p className="text-xs sm:text-sm text-[#8B8B8B] text-center md:text-left">
              © 2026 Solace Egypt. All rights reserved.
            </p>

            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href="https://www.tiktok.com/@solace.egypt"
                className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="TikTok"
              >
                <i className="ri-tiktok-fill text-[#FDFBF7] text-lg sm:text-base" />
              </a>

              <a
                href="https://wa.me/message/FCKA446LLDR5H1"
                className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="WhatsApp"
              >
                <i className="ri-whatsapp-line text-[#FDFBF7] text-lg sm:text-base" />
              </a>

              <a
                href="mailto:egypt@solaceco.org"
                className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Email"
              >
                <i className="ri-mail-line text-[#FDFBF7] text-lg sm:text-base" />
              </a>

              <a
                href="https://www.instagram.com/solace.egypt"
                className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                <i className="ri-instagram-line text-[#FDFBF7] text-lg sm:text-base" />
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
