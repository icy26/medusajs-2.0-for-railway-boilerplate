import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-[#CCCCCC]">
      <div className="max-w-[1120px] mx-auto px-6 py-10 grid gap-10">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h2 className="text-[#FFFFFF] font-bold text-lg mb-4">
              Revive Webshop
            </h2>
            <p className="text-sm">
              Your comfort, our craft. High-quality products designed to bring
              style and ease into your everyday life.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#FFFFFF] font-semibold text-base mb-3">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {["About Us", "FAQs", "Terms & Conditions", "Contact"].map(
                (text) => (
                  <li key={text}>
                    <Link
                      href={`/${text.toLowerCase().replace(/\s+/g, "")}`}
                      className="text-[#D1CCBB] hover:text-[#BFB69F] transition-colors duration-300"
                    >
                      {text}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#FFFFFF] font-semibold text-base mb-3">
              Contact
            </h3>
            <p className="text-sm">Email: support@revive.com</p>
            <p className="text-sm">Phone: +44 1234 567 890</p>
            <p className="text-sm">Address: London, UK</p>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-[#FFFFFF] font-semibold text-base mb-3">
              Follow Us
            </h3>
            <div className="flex gap-4 text-[#D1CCBB]">
              {[
                { Icon: FaFacebook, url: "https://facebook.com" },
                { Icon: FaInstagram, url: "https://instagram.com" },
                { Icon: FaTwitter, url: "https://twitter.com" },
              ].map(({ Icon, url }) => (
                <Link
                  key={url}
                  href={url}
                  target="_blank"
                  className="hover:text-[#BFB69F] transition-colors duration-300"
                >
                  <Icon className="w-6 h-6" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="border-t border-[#333333] pt-4 text-center text-sm text-[#CCCCCC]">
          © {new Date().getFullYear()} Revive Webshop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
