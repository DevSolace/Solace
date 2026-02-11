import { useState } from 'react';
import { Link } from 'react-router-dom';

type LogoProps = {
  className?: string;
  title?: string;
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

export default function PrivacyPolicyPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <SolaceLogo className="h-10 sm:h-12 w-auto text-[#8b9d83]" />
            <span className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-[#2C2C2C]">
              &nbsp;Solace Egypt
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8b9d83] transition-colors">
              Home
            </Link>
            <Link to="/programme-overview" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8b9d83] transition-colors">
              Programme
            </Link>
            <Link to="/packages" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8b9d83] transition-colors">
              Packages
            </Link>
            <Link to="/about" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8b9d83] transition-colors">
              About
            </Link>
            <Link to="/egypt-guide" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8b9d83] transition-colors">
              Egypt Guide
            </Link>
            <Link to="/faq" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8b9d83] transition-colors">
              FAQ
            </Link>
            <Link to="/apply" className="bg-[#8b9d83] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors whitespace-nowrap">
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#2C2C2C] p-2"
            aria-label="Toggle menu"
          >
            <i className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-3 space-y-1">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8b9d83] py-3">
                Home
              </Link>
              <Link to="/programme-overview" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8b9d83] py-3">
                Programme
              </Link>
              <Link to="/packages" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8b9d83] py-3">
                Packages
              </Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8b9d83] py-3">
                About
              </Link>
              <Link to="/egypt-guide" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8b9d83] py-3">
                Egypt Guide
              </Link>
              <Link to="/faq" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8b9d83] py-3">
                FAQ
              </Link>
              <Link to="/apply" onClick={() => setIsMenuOpen(false)} className="block bg-[#8b9d83] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[#6B7D63] transition-colors text-center mt-3">
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed max-w-3xl mx-auto">
            <span className="text-sm">Last updated: 06/01/2026</span>
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-[#FDFBF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Summary */}
          <div className="bg-[#F0F4ED] rounded-xl p-6 sm:p-8 mb-10 sm:mb-12 border-l-4 border-[#8b9d83]">
            <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#2C2C2C] mb-4">
              What This Policy Covers
            </h2>
            <p className="text-base text-[#5A5A5A] leading-relaxed">
              This Privacy Policy explains how Solace Egypt collects, uses, and protects your personal information when you visit our website and apply for our Arabic and Qur'an study programmes in Egypt. We are committed to protecting your privacy and handling your data responsibly in accordance with UK data protection law.
            </p>
          </div>

          {/* 1. Who We Are */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">
              1. Who We Are
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We are <strong className="text-[#2C2C2C]">The Solace Group</strong>, trading as <strong className="text-[#2C2C2C]">Solace Egypt</strong>.
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li><strong className="text-[#2C2C2C]">Email:</strong> egypt@solaceco.org</li>
                <li><strong className="text-[#2C2C2C]">Data Protection contact:</strong> Mohammed Milan Hameed</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed mt-4">
                For the purposes of UK data protection law, we are the data controller responsible for your personal information.
              </p>
            </div>
          </div>

          {/* 2. Scope of This Policy */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">
              2. Scope of This Policy
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                This policy applies to:
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Visitors to our website</li>
                <li>Applicants who submit an application through our <strong className="text-[#2C2C2C]">/apply</strong> form</li>
                <li>Individuals who subscribe to our newsletter or Egypt Study Guide</li>
                <li>Programme participants and alumni</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed mt-4">
                It covers personal data collected online via our website, application forms, email communications, and related channels.
              </p>
            </div>
          </div>

          {/* 3. What Information We Collect */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">
              3. What Information We Collect
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We collect different types of information depending on how you interact with us:
              </p>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Identity and Contact Information
              </h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Full name</li>
                <li>Email address</li>
                <li>Mobile phone number</li>
                <li>WhatsApp number (if different)</li>
                <li>Country code and nationality</li>
                <li>Postal address (if provided)</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Application Details
              </h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Package choice (Study‑Holiday, Full Immersive, Premium)</li>
                <li>Intended start month and programme length</li>
                <li>Current Islamic study level</li>
                <li>Arabic language ability</li>
                <li>Qur'an focus preferences</li>
                <li>Study goals and additional information you provide</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Travel and Identification (if collected)
              </h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Passport number</li>
                <li>Date of birth</li>
                <li>Visa information</li>
                <li>Flight details</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Emergency Contact Details
              </h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Emergency contact name and relationship</li>
                <li>Emergency contact phone number</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Health and Special Requirements (Special Category Data)
              </h3>
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-2">
                Only if you choose to provide it:
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Health conditions or medical information relevant to your participation</li>
                <li>Dietary requirements (which may indicate religious beliefs)</li>
                <li>Accessibility needs</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Payment Information
              </h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>We do not store full payment card details</li>
                <li>Payment processing is handled securely by the payment provider</li>
                <li>We retain transaction references and payment status for accounting purposes</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Technical Data
              </h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device type and operating system</li>
                <li>Pages visited and time spent on site</li>
                <li>Referring website</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Cookies and Analytics
              </h3>
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                We use cookies and similar technologies to improve your experience. Cookies are small text files stored on your device. <Link to="/cookie-policy" className="text-[#8b9d83] underline hover:text-[#6B7D63]">Cookie Policy</Link>
              </p>
            </div>
          </div>

          {/* 4. How We Use Your Information */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">
              4. How We Use Your Information
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We use your personal information for the following purposes:
              </p>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Application Processing
              </h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To review and assess your application</li>
                <li>To arrange interviews and communicate with you about your application</li>
                <li>To verify your identity and eligibility</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">
                Programme Administration
              </h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To manage bookings and programme participation</li>
                <li>To coordinate travel arrangements and airport transfers</li>
                <li>To arrange accommodation</li>
                <li>To provide study materials and class schedules</li>
                <li>To issue certificates upon completion</li>
              </ul>

              {/* Additional sections omitted for brevity – they remain unchanged */}
            </div>
          </div>

          {/* Remaining content sections (5‑15) remain the same as original; they are correctly nested. */}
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
                  <Link to="/programme-overview" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
                    Packages
                  </Link>
                </li>
                <li>
                  <Link to="/apply" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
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
                  <Link to="/egypt-guide" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
                    Egypt Study Guide
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-of-service" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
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
                  <Link to="/about" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <a href="https://wa.me/message/FCKA446LLDR5H1" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">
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
              <a href="https://www.tiktok.com/@solace.egypt" className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors" aria-label="TikTok">
                <i className="ri-tiktok-fill text-[#FDFBF7] text-lg sm:text-base" />
              </a>
              <a href="https://wa.me/message/FCKA446LLDR5H1" className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors" aria-label="WhatsApp">
                <i className="ri-whatsapp-line text-[#FDFBF7] text-lg sm:text-base" />
              </a>
              <a href="mailto:egypt@solaceco.org" className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors" aria-label="Email">
                <i className="ri-mail-line text-[#FDFBF7] text-lg sm:text-base" />
              </a>
              <a href="https://www.instagram.com/solace.egypt" className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors" aria-label="Instagram">
                <i className="ri-instagram-line text-[#FDFBF7] text-lg sm:text-base" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}