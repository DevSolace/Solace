import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { SEO } from '@/utils/seo';

export default function CookiePolicyPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <SEO
        title="Cookie Policy | Solace Egypt"
        description="How Solace Egypt uses cookies and similar technologies on egypt.solaceco.org, and how you can control them."
        keywords="cookie policy, cookies, consent, UK GDPR, Solace Egypt"
      />

      <div className="min-h-screen bg-[#FDFBF7]">
        {/* Navigation */}
        <nav
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? 'bg-white shadow-sm' : 'bg-transparent'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-[#2C2C2C]">
                Solace Egypt
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                Home
              </Link>
              <Link
                to="/programme-overview"
                className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors"
              >
                Programme
              </Link>
              <Link to="/packages" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                Packages
              </Link>
              <Link to="/about" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                About
              </Link>
              <Link to="/egypt-guide" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                Egypt Guide
              </Link>
              <Link to="/faq" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                FAQ
              </Link>
              <Link
                to="/apply"
                className="bg-[#8B9D83] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors whitespace-nowrap"
              >
                Apply Now
              </Link>
            </div>

            <button className="md:hidden text-[#2C2C2C] p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`} />
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
              <div className="px-4 py-3 space-y-1">
                <Link
                  to="/"
                  className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/programme-overview"
                  className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Programme
                </Link>
                <Link
                  to="/packages"
                  className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Packages
                </Link>
                <Link
                  to="/about"
                  className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/egypt-guide"
                  className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Egypt Guide
                </Link>
                <Link
                  to="/faq"
                  className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
                <Link
                  to="/apply"
                  className="block bg-[#8B9D83] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[#6B7D63] transition-colors text-center mt-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Apply Now
                </Link>
              </div>
            </div>
          )}
        </nav>

        {/* Hero */}
        <section
          className="relative pt-28 sm:pt-32 pb-12 sm:pb-16"
          style={{ background: 'linear-gradient(135deg, #FDFBF7 0%, #F5F1E8 100%)' }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                'url(https://static.readdy.ai/image/482395f81e1eddea0bedaf0f50690b35/614c0248879242a01e766fc04ba8d615.jpeg)',
              backgroundRepeat: 'repeat',
              backgroundSize: '200px'
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-block border-2 border-[#8B9D83] rounded-md px-4 sm:px-6 py-2 mb-4 sm:mb-6">
                <span className="text-xs sm:text-sm uppercase tracking-wider text-[#8B9D83] font-medium">POLICIES</span>
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#2C2C2C] leading-tight">Cookie Policy</h1>
              <p className="mt-4 text-base sm:text-lg text-[#5A5A5A] leading-relaxed">
                Last updated: <span className="font-medium">February 10, 2026</span>
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <div className="space-y-10 text-[#4A4A4A] leading-relaxed">
            {/* Intro */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2C2C] mb-3">Overview</h2>
              <p>
                This Cookie Policy explains how Solace Egypt (referred to in this policy as “Solace”, “we”, “us” or “our”)
                uses cookies and similar technologies when you visit our website at{' '}
                <span className="font-medium">egypt.solaceco.org</span> (the “Website”).
              </p>
              <p className="mt-3">
                Cookies help our Website function, improve performance, and provide reporting. Some cookies may process
                information that can be personal data under UK data protection law, including the UK GDPR and the Data
                Protection Act 2018, especially when combined with other information we hold.
              </p>
              <p className="mt-3">
                Where consent is required for certain cookies, we will ask you before placing them (except for cookies
                that are strictly necessary for the Website to work). You can change your cookie choices at any time
                via your browser settings and, where available, our cookie controls.
              </p>
            </div>

            {/* Section 1 */}
            <div>
              <h2 className="text-2xl font-serif text-[#2C2C2C] mb-3">1. What Are Cookies?</h2>
              <p>
                Cookies are small text files stored on your computer, phone, or tablet when you visit a website. They are
                widely used to make websites work, improve how they run, and provide insights into usage.
              </p>
              <p className="mt-3">
                Cookies can be “session” cookies (which expire when you close your browser) or “persistent” cookies (which
                stay on your device for a defined period or until you delete them). Some cookies are placed directly by us
                and others are placed by third parties whose services appear on our Website.
              </p>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
                  <h3 className="font-semibold text-[#2C2C2C] mb-2">First party cookies</h3>
                  <p className="text-sm">
                    Set by Solace Egypt to support core features such as navigation, security, and remembering key preferences.
                  </p>
                </div>
                <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
                  <h3 className="font-semibold text-[#2C2C2C] mb-2">Third party cookies</h3>
                  <p className="text-sm">
                    Set by external providers (for example, analytics providers) to help measure performance and understand usage.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-2xl font-serif text-[#2C2C2C] mb-3">2. Why We Use Cookies</h2>
              <p>
                We use cookies for a limited set of purposes. Some are strictly necessary to deliver the Website and its
                features. Others help us understand how the Website is used so we can improve content, performance, and user
                experience.
              </p>

              <div className="mt-5 space-y-4">
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-[#2C2C2C] mb-2">Strictly necessary cookies</h3>
                  <p className="text-sm">
                    These cookies are required for the Website to function. They support essential actions such as page navigation,
                    load balancing, and basic security. Without these cookies, services you request cannot be provided.
                  </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-[#2C2C2C] mb-2">Analytics and measurement cookies</h3>
                  <p className="text-sm">
                    These cookies help us understand how people interact with the Website. They can show which pages are visited,
                    how long users spend on pages, how they arrived at the Website, and whether any errors occurred. We use these
                    insights to improve usability and content.
                  </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-[#2C2C2C] mb-2">Preference cookies</h3>
                  <p className="text-sm">
                    These cookies remember choices you make, such as language preferences, and help provide a more consistent
                    experience. If you disable these, some parts of the Website may feel less personalised.
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-[#5A5A5A]">
                Note: If we ever add new cookie categories (for example, marketing cookies), this policy will be updated and, where
                required, we will request consent before enabling them.
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-2xl font-serif text-[#2C2C2C] mb-3">3. Cookies We Use</h2>
              <p>
                The cookies below are examples of cookies that may be served through our Website. The exact cookies may vary
                depending on the pages you visit and the services active at the time. Where possible, we keep this list updated.
              </p>

              <div className="mt-6 space-y-6">
                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[#2C2C2C]">Analytics cookies</h3>
                      <p className="text-sm text-[#5A5A5A] mt-1">
                        Used to understand how visitors use the Website and to help improve performance and content.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div className="border border-gray-100 rounded-xl p-4">
                      <p className="font-medium text-[#2C2C2C]">Google Analytics</p>
                      <div className="mt-2 text-sm space-y-1">
                        <p>
                          <strong>_ga</strong> (Provider: .solaceco.org)  
                          Purpose: Distinguishes users by assigning a randomly generated identifier to build aggregated usage statistics.  
                          Expiry: Approximately 2 years.
                        </p>
                        <p>
                          <strong>_ga_#</strong> (Provider: .solaceco.org)  
                          Purpose: Maintains session state and helps calculate visits and sessions.  
                          Expiry: Approximately 2 years.
                        </p>
                      </div>
                    </div>

                    <div className="border border-gray-100 rounded-xl p-4">
                      <p className="font-medium text-[#2C2C2C]">Adobe Analytics (if enabled)</p>
                      <div className="mt-2 text-sm space-y-1">
                        <p>
                          <strong>s7</strong> (Provider: egypt.solaceco.org)  
                          Purpose: Gathers information about site usage and user behaviour for reporting and improvement.  
                          Expiry: Session (clears when you close your browser, depending on your device settings).
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="text-lg font-semibold text-[#2C2C2C]">Unclassified or local storage items</h3>
                  <p className="text-sm text-[#5A5A5A] mt-1">
                    These items may be stored via local storage rather than traditional cookies. They support basic site functionality
                    such as remembering language or helping identify the device for consistency.
                  </p>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="border border-gray-100 rounded-xl p-4">
                      <p>
                        <strong>readdy_device_id</strong> (Provider: egypt.solaceco.org)  
                        Storage: Local storage  
                        Purpose: Helps maintain consistent behaviour across visits (for example, device or session consistency).  
                        Expiry: Persistent until removed.
                      </p>
                    </div>
                    <div className="border border-gray-100 rounded-xl p-4">
                      <p>
                        <strong>i18nextLng</strong> (Provider: egypt.solaceco.org)  
                        Storage: Local storage  
                        Purpose: Stores your language preference so the Website can display your chosen language next time you visit.  
                        Expiry: Persistent until removed.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F0F4ED] border border-[#E3EBDD] rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Important note on changes</h3>
                  <p className="text-sm text-[#4A4A4A]">
                    Providers may occasionally change cookie names, identifiers, or expiration periods. Where this happens,
                    we will update this page as soon as reasonably possible.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-2xl font-serif text-[#2C2C2C] mb-3">4. Managing Cookies</h2>
              <p>
                You can manage cookies in a few ways. You may be able to set preferences using a cookie banner or controls on the
                Website (if available). You can also adjust settings in your browser to block or delete cookies.
              </p>

              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="font-semibold text-[#2C2C2C] mb-2">Browser controls</h3>
                  <p className="text-sm">
                    Most browsers allow you to refuse cookies or delete existing cookies. If you block cookies, parts of the Website
                    may not work properly. You can usually find these controls in your browser’s settings or privacy section.
                  </p>
                </div>
                <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="font-semibold text-[#2C2C2C] mb-2">Strictly necessary cookies</h3>
                  <p className="text-sm">
                    Strictly necessary cookies are required to provide core features and cannot be switched off through site controls.
                    You can still block them in your browser, but the Website may stop working as intended.
                  </p>
                </div>
              </div>

              <div className="mt-6 border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                <h3 className="font-semibold text-[#2C2C2C] mb-2">Common browsers</h3>
                <p className="text-sm text-[#5A5A5A]">
                  For help managing cookies, refer to your browser’s support pages. The steps vary between browsers and versions.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Chrome', 'Safari', 'Firefox', 'Edge'].map((b) => (
                    <span key={b} className="text-xs px-3 py-1 rounded-full bg-[#F5F1E8] text-[#2C2C2C]">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-2xl font-serif text-[#2C2C2C] mb-3">5. Similar Technologies</h2>
              <p>
                Cookies are not the only technology used to recognise users. We may also use similar tools such as pixels or web
                beacons in limited cases. These are small graphics or code snippets that can help measure how content is used, such as
                whether a page was viewed or a link was clicked.
              </p>
              <p className="mt-3">
                In many cases, these tools rely on cookies or local storage to work properly. If you block cookies, these technologies
                may not function as intended, and some reporting may be less accurate.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-2xl font-serif text-[#2C2C2C] mb-3">6. Updates to This Policy</h2>
              <p>
                We may update this Cookie Policy from time to time to reflect changes in technology, the cookies we use, legal
                requirements, or our operational practices. When we update this policy, we will revise the “Last updated” date at the top
                of this page.
              </p>
              <p className="mt-3">
                If we make material changes (for example, introducing new cookie categories), we will take appropriate steps to inform you,
                including requesting consent where required.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-2xl font-serif text-[#2C2C2C] mb-3">7. Contact Us</h2>
              <p>If you have questions about cookies, your choices, or this policy, contact us:</p>
              <div className="mt-4 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <p className="text-sm">
                  Email: <strong>support@solaceco.org</strong>
                </p>
                <p className="text-sm mt-2 text-[#5A5A5A]">
                  For broader data protection topics, please also refer to our{' '}
                  <Link to="/privacy-policy" className="text-[#8B9D83] underline hover:text-[#6B7D63]">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#2C2C2C] text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                'url(https://readdy.ai/api/search-image?query=islamic%20geometric%20pattern%20white%20minimal%20seamless%20tile%20arabesque%20design%20simple%20elegant%20line%20art%20vector%20style%20clean&width=400&height=400&seq=footerpattern001&orientation=squarish)',
              backgroundRepeat: 'repeat',
              backgroundSize: '200px'
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative z-10">
            <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-8 sm:gap-12 mb-12 sm:mb-16">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl font-serif text-[#FDFBF7]">Solace Egypt</span>
                </div>
                <p className="text-base sm:text-xl md:text-2xl font-serif text-[#FDFBF7] leading-snug">
                  Your trusted path to Arabic & Qur&apos;an mastery in Cairo
                </p>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Programme</h4>
                <ul className="space-y-3">
                  <li>
                    <Link to="/programme-overview" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Overview
                    </Link>
                  </li>
                  <li>
                    <Link to="/packages" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Packages
                    </Link>
                  </li>
                  <li>
                    <Link to="/apply" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Apply Now
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Resources</h4>
                <ul className="space-y-3">
                  <li>
                    <Link to="/egypt-guide" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Egypt Study Guide
                    </Link>
                  </li>
                  <li>
                    <Link to="/faq" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Policies</h4>
                <ul className="space-y-3">
                  <li>
                    <Link to="/privacy-policy" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms-of-service" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link to="/cookie-policy" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Cookie Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/disclaimer" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Disclaimer
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Connect</h4>
                <ul className="space-y-3">
                  <li>
                    <Link to="/about" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/apply" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <a href="https://wa.me/message/FCKA446LLDR5H1" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">
                      WhatsApp Support
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col items-center gap-3">
              <p className="text-xs sm:text-sm text-[#8B8B8B] text-center md:text-left">© 2025 Solace Egypt. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
