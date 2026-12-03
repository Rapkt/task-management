import Link from "next/link";
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from "react-icons/fi";
import {Icon} from "next/dist/lib/metadata/types/metadata-types";
import {IconType} from "react-icons";

interface NavLink{
  label:string,
  href:string,
}
const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

interface SocalLink{
  label:string,
  href:string,
  icon:IconType,
}
const socialLinks: SocalLink[] = [
  { label: "GitHub", href: "https://github.com", icon: FiGithub },
  { label: "Twitter", href: "https://twitter.com", icon: FiTwitter },
  { label: "LinkedIn", href: "https://linkedin.com", icon: FiLinkedin },
  { label: "Email", href: "mailto:hello@example.com", icon: FiMail },
];

const Footer = () => {
  return (
    <footer className="w-full bg-slate-50 border-t border-slate-200">
      <div className="w-11/12 mx-auto px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900">
              Task Management
            </Link>
            <p className="text-sm text-gray-500 max-w-xs">
              Capture tasks fast, stay focused on priorities, and keep your
              workflow clutter-free.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-gray-500 hover:text-blue-600 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              Connect
            </h3>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-full bg-white border border-slate-200 text-gray-600 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Task Management. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-blue-600 transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-gray-500 hover:text-blue-600 transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;