import { Link } from 'react-router-dom';
import LoadingImage from '../ui/LoadingImage';
import BookingLink from '../ui/BookingLink';

const footerLinks = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: '/#hero' },
      { label: 'About', href: '/#about' },
      { label: 'Facilities', href: '/#facilities' },
      { label: 'Pricing', href: '/#pricing' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Gallery', href: '/#gallery' },
      { label: 'Reviews', href: '/#reviews' },
      { label: 'Rules', href: '/#rules' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950">
      <div className="container-court py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Link
              to="/"
              aria-label="Kembali ke beranda Courtline"
              className="group inline-block transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-court-500 focus-visible:ring-offset-2"
            >
              <LoadingImage
                src="/images/courtline-transparan.png"
                alt="Courtline"
                loading="eager"
                bare
                className="h-10 w-auto transition-transform duration-200 group-active:scale-95"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-gray-600 dark:text-gray-400">
              Premium indoor padel experience in Cimahi. Play, compete, and connect in a modern sporting environment.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com/courtline.bdg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition-colors hover:bg-court-100 hover:text-court-700 dark:bg-gray-800 dark:text-gray-400"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 2 .3 2.5.5.7.3 1.2.7 1.7 1.2s.9 1 1.2 1.7c.2.5.4 1.3.5 2.5.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 2-.5 2.5-.3.7-.7 1.2-1.2 1.7s-1 .9-1.7 1.2c-.5.2-1.3.4-2.5.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-2-.3-2.5-.5-.7-.3-1.2-.7-1.7-1.2s-.9-1-1.2-1.7c-.2-.5-.4-1.3-.5-2.5-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.3-2 .5-2.5.3-.7.7-1.2 1.2-1.7s1-.9 1.7-1.2c.5-.2 1.3-.4 2.5-.5 1.3-.1 1.7-.1 4.9-.1zM12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6 3.3.9 2.6 1.3 1.9 2 .7 3.2.1 4.2 0 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.2.6 3 .3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 3 .6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.2-.3 3-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.6-3 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.2-.6-3-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.7-.5-3-.6C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"/></svg>
              </a>
              <a
                href="https://wa.me/6281223527750"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition-colors hover:bg-green-100 hover:text-green-700 dark:bg-gray-800 dark:text-gray-400"
                aria-label="WhatsApp"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.5 14.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1s0-.5.2-.6l.5-.6c.1-.1.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.1-.7-1.7-.9-2.3-.3-.6-.5-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.3 3.6 5.6 5 .7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4s-.2-.3-.5-.5zM12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm6.9 17.1c-.4 1.1-1.3 2-2.4 2.3-3.2.9-8.8.6-11.7-2.3-2.8-2.8-3.1-7.4-2.3-11.7.3-1.1 1.2-2 2.3-2.4 1.1-.4 2.3-.2 3.2.6.6.5.9 1.3.8 2.1-.1.8-.6 1.5-1.3 1.9-.1.1-.2.2-.2.3.1.4.6 1.6 1.3 2.3.7.7 1.9 1.2 2.3 1.3h.3c.1 0 .2-.1.2-.2.4-.7 1.1-1.2 1.9-1.3.8-.1 1.6.2 2.1.8.8.9 1 2.1.6 3.2z"/></svg>
              </a>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-gray-500">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-600 transition-colors hover:text-court-600 dark:text-gray-400 dark:hover:text-court-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 dark:border-gray-800 sm:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Courtline. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <BookingLink className="btn-primary text-sm">
              Book a Court
            </BookingLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
