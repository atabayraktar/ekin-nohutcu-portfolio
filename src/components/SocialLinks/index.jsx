import MadeByAta from "../MadeByAta";

const LINKS = [
  {
    href: "/ekin-nohutcu-cv.pdf",
    icon: "/images/icons/cv.svg",
    alt: "CV (PDF)",
    rel: "noopener noreferrer",
  },
  {
    href: "https://github.com/ekinnohutcu",
    icon: "/images/icons/github.webp",
    alt: "github icon",
    rel: "noreferrer",
  },
  {
    href: "https://www.linkedin.com/in/ekinnohutcu/",
    icon: "/images/icons/linkedin.webp",
    alt: "linkedin icon",
    rel: "noreferrer",
  },
  {
    href: "mailto:ekinnohutc@gmail.com",
    icon: "/images/icons/email.webp",
    alt: "email icon",
    rel: "noreferrer",
  },
];

function Icons() {
  return LINKS.map((link) => (
    <a key={link.href} href={link.href} target="_blank" rel={link.rel}>
      <img src={link.icon} alt={link.alt} />
    </a>
  ));
}

export default function SocialLinks() {
  return (
    <>
      <div className="social-icons-desktop">
        <Icons />
        <div className="social-credit">
          <MadeByAta />
        </div>
      </div>
      <div className="social-icons-mobile">
        <Icons />
        <div className="social-credit">
          <MadeByAta />
        </div>
      </div>
    </>
  );
}
