import React from 'react';

interface SocialLink {
  href: string;
  label: string;
  iconSrc: string;
}

const socialLinks: SocialLink[] = [
  {
    href: 'https://linkedin.com',
    label: 'LinkedIn',
    iconSrc: '/images/linkedin logo.png',
  },
  {
    href: 'https://facebook.com',
    label: 'Facebook',
    iconSrc: '/images/facebook logo.png',
  },
  {
    href: 'https://wa.me',
    label: 'WhatsApp',
    iconSrc: '/images/whatsapp logo.png',
  },
  {
    href: 'https://instagram.com',
    label: 'Instagram',
    iconSrc: '/images/insta logo.png',
  },
  {
    href: 'https://youtube.com',
    label: 'YouTube',
    iconSrc: '/images/youtube logo.png',
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#363636] text-white w-full">
      {/* Desktop layout */}
      <div className="hidden md:block">
        <div className="max-w-6xl mx-auto px-14 flex flex-col items-start">
          {/* Logo on left with bottom margin */}
          <img
            src="/images/logo.png"
            alt="Logo"
            width={110}
            height={110}
            className="rounded-full mb-8"
          />

          {/* Headline with max width */}
          <div className="mb-10 max-w-[900px] text-left">
            <p className="font-normal text-xl leading-7">
              Empowering students with premium Economics education to achieve
              academic excellence and real-world understanding.
            </p>
          </div>

          {/* Section links grid */}
          <div className="w-full flex justify-start">
            <div className="grid grid-cols-6 gap-7 w-full max-w-[1000px]">
              <div>
                <div className="font-bold text-[#258cff] mb-2 uppercase text-sm tracking-wider">
                  Our Courses
                </div>
                <div className="space-y-1 text-base font-normal">
                  <div>Class 11th Commerce</div>
                  <div>Class 12th Commerce</div>
                  <div>CUET Commerce</div>
                  <div>CAT Preparation</div>
                  <div>Entrance Exams</div>
                </div>
              </div>
              <div>
                <div className="font-bold text-[#258cff] mb-2 uppercase text-sm tracking-wider">
                  Study Material
                </div>
                <div className="space-y-1 text-base font-normal">
                  <div>Free Mock Test</div>
                  <div>Cheat Sheets</div>
                  <div>Past Papers, Notes/Formula sheets</div>
                </div>
              </div>
              <div>
                <div className="font-bold text-[#258cff] mb-2 uppercase text-sm tracking-wider">
                  Coaching Mood
                </div>
                <div className="space-y-1 text-base font-normal">
                  <div>Offline Centers</div>
                  <div>Online Coaching</div>
                  <div>Offline Coaching</div>
                  <div>Hybrid Batches</div>
                </div>
              </div>
              <div>
                <div className="font-bold text-[#258cff] mb-2 uppercase text-sm tracking-wider">
                  Expert Tips
                </div>
                <div className="space-y-1 text-base font-normal">
                  <div>Blog / Articles</div>
                  <div>BST, Economics , Accounts</div>
                  <div>Exams Strategies</div>
                  <div>How to Guides</div>
                </div>
              </div>
              <div>
                <div className="font-bold text-[#258cff] mb-2 uppercase text-sm tracking-wider">
                  About Us
                </div>
                <div className="space-y-1 text-base font-normal">
                  <div>About the Institute</div>
                  <div>FAQs</div>
                  <div>Contact Us</div>
                  <div>Careers</div>
                  <div>Privacy Policy</div>
                  <div>Term and Condition</div>
                </div>
              </div>
              <div>
                <div className="font-bold text-[#258cff] mb-2 uppercase text-sm tracking-wider">
                  Get Started
                </div>
                <div className="space-y-1 text-base font-normal">
                  <div>Free Demo</div>
                  <div>Free Resource -</div>
                  <div>
                    <button className="bg-[#845848] hover:bg-[#ad8053] text-white px-7 py-1.5 mt-2 rounded-full">
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social icons aligned left with margin-top */}
          <div className="flex gap-4 justify-start mt-14 mb-14">
            {socialLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <img
                  src={link.iconSrc}
                  alt={`${link.label} logo`}
                  width={58}
                  height={58}
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile layout */}
      <div className="block md:hidden w-full pt-8 pb-5 px-6">
        <div className="flex flex-col items-start gap-6">
          {/* Logo aligned left, larger size and margin bottom */}
          <img
            src="/images/logo.png"
            alt="Logo"
            width={90}
            height={90}
            className="rounded-full mb-6"
          />
          {/* Text */}
          <p className="text-white font-normal text-lg text-left max-w-[310px]">
            Empowering students with premium Economics education to achieve
            academic excellence and real-world understanding.
          </p>
          {/* Section titles stacked vertically */}
          <div className="flex flex-col w-full space-y-2">
            {[
              'OUR COURSES',
              'STUDY MATERIAL',
              'COACHING MOOD',
              'EXPERT TIPS',
              'ABOUT US',
              'GET STARTED',
            ].map((title) => (
              <span key={title} className="text-[#258cff] font-bold text-sm">
                {title}
              </span>
            ))}
          </div>
          <button className="w-full max-w-xs bg-[#845848] hover:bg-[#ad8053] text-white rounded-full py-2">
            Enroll Now
          </button>
          {/* Socials left aligned */}
          <div className="flex gap-5 justify-start w-full mt-2 mb-5">
            {socialLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <img
                  src={link.iconSrc}
                  alt={`${link.label} logo`}
                  width={48}
                  height={48}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;