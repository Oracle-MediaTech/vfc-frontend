"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, MapPin } from "lucide-react";
import { VisionMark } from "./BrandMark";
import { FindChurchModal } from "./VisionModals";

interface VisionFooterProps {
  onOpenFindChurch?: () => void;
}

export const VisionFooter: React.FC<VisionFooterProps> = ({
  onOpenFindChurch,
}) => {
  const router = useRouter();
  const [localFindChurchOpen, setLocalFindChurchOpen] = useState(false);

  const handleFindChurch = () => {
    if (onOpenFindChurch) {
      onOpenFindChurch();
    } else {
      setLocalFindChurchOpen(true);
    }
  };

  return (
    <>
      <footer
        id="footer"
        className="bg-[#0B1120] text-slate-300 pt-16 pb-10 px-5 sm:px-8"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10 pb-12 border-b border-slate-800/80">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
                <VisionMark size={26} inverted />
                <span className="font-display font-extrabold text-[17px] tracking-[0.14em] text-white">
                  VISION
                </span>
              </Link>
              <p className="text-xs leading-relaxed text-slate-400 max-w-xs">
                Church Management &amp; Community Platform.
                <br />
                Purpose-built for African churches.
              </p>
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Product
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li>
                  <Link href="/#live-studio" className="hover:text-white">
                    Live Studio
                  </Link>
                </li>
                <li>
                  <Link href="/#giving" className="hover:text-white">
                    Giving &amp; Accounts
                  </Link>
                </li>
                <li>
                  <Link href="/#member-app" className="hover:text-white">
                    Branded Member App
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:text-white">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Company
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li>
                  <Link
                    href="/workspace?tab=reports"
                    className="hover:text-white"
                  >
                    Interactive Demo App
                  </Link>
                </li>
                {/* <li>
                <Link href="/custom" className="hover:text-white">
                  Vision Family Church Site
                </Link>
              </li> */}
                <li>
                  <Link href="/login" className="hover:text-white">
                    Dashboard Login
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleFindChurch}
                    className="hover:text-white cursor-pointer"
                  >
                    Find your church
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Contact
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  hello@vision.cc
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  support@vision.cc
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>
                    Chindah Street, Ada-George, Port Harcourt, Rivers State,
                    Nigeria
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 pb-10 sm:pb-8 lg:pb-0 lg:pr-0 md:pr-14 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
            <div>&copy; 2026 Vision Systems Limited. All rights reserved.</div>
            <div>Made with for the African Church</div>
          </div>
        </div>
      </footer>

      {!onOpenFindChurch && (
        <FindChurchModal
          open={localFindChurchOpen}
          onClose={() => setLocalFindChurchOpen(false)}
          onSelectChurch={() => router.push("/workspace?tab=reports")}
        />
      )}
    </>
  );
};
