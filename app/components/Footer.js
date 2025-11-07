"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#f9f9f9] text-gray-800 pt-16 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Column 1 - Logo + Summary */}
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/assets/img/logo.png"
                alt="IDS Helpdesk Logo"
                width={80}
                height={80}
                className="object-contain mb-4"
              />
            </Link>
            <p className="text-sm text-gray-600 leading-relaxed">
              IDS Helpdesk is a multi-channel support solution by{" "}
              <b>Intermediate Data Systems</b>, built to unify WhatsApp, Email, and
              internal support into one intelligent customer care platform.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h6 className="font-semibold text-gray-900 mb-4">Quick Links</h6>
            <ul className="space-y-2 text-sm">
              <li><Link href="/features" className="hover:text-[#00b5ad]">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-[#00b5ad]">Pricing</Link></li>
              <li><Link href="/demo" className="hover:text-[#00b5ad]">Demo</Link></li>
              <li><Link href="/contact" className="hover:text-[#00b5ad]">Contact</Link></li>
              <li><Link href="/signup" className="hover:text-[#00b5ad]">Start Free Trial</Link></li>
            </ul>
          </div>

          {/* Column 3 - About IDS */}
          <div>
            <h6 className="font-semibold text-gray-900 mb-4">About IDS</h6>
            <p className="text-sm text-gray-600 leading-relaxed">
              Intermediate Data Systems provides scalable enterprise and AI-driven
              solutions that power the digital transformation of modern businesses
              across Africa.
            </p>
            <a
              href="https://www.intermediateds.co.za"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-[#00b5ad] font-medium hover:underline"
            >
              Visit Corporate Site →
            </a>
          </div>

          {/* Column 4 - Subscribe */}
          <div>
            <h6 className="font-semibold text-gray-900 mb-4">Subscribe</h6>
            <p className="text-sm text-gray-600 mb-3">
              Join our mailing list to receive updates on features, new releases, and Helpdesk tips.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing!");
              }}
              className="flex w-full"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="w-full border border-gray-300 px-4 py-2 rounded-l-md text-sm focus:outline-none focus:border-[#00b5ad]"
                required
              />
              <button
                type="submit"
                className="bg-[#00b5ad] text-white px-5 rounded-r-md hover:bg-[#009891] transition"
              >
                Go
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} <b>IDS Helpdesk</b> — A division of Intermediate Data Systems.
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a
              href="https://www.linkedin.com/company/intermediate-data-systems/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00b5ad] hover:text-[#007d7a] transition"
            >
              <i className="fa-brands fa-linkedin-in text-lg"></i>
            </a>
            <a
              href="/privacy"
              className="hover:text-[#00b5ad] transition"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
