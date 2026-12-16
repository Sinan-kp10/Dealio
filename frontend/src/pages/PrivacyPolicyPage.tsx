import { useLayoutEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../constants/routes.constants";
import { ArrowLeft } from "lucide-react";

const SECTIONS = [
  {
    title: "1. Information We Collect",
    intro:
      "When you register and use Dealio as a Customer or Enterprise, we collect only the information necessary to operate our quotation, communication, and payment settlement workflows:",
    points: [
      "Account and profile details including your full name, email address, phone number, and account role.",
      "Enterprise verification records such as business name, business description, KYC documents, and bank account details required for payout settlements.",
      "Quotation requests, submitted proposals, pricing breakdowns, delivery timelines, chat messages, and uploaded file attachments.",
      "Payment and payout transaction records, including transaction codes, payout references, and receipts processed through our payment partners.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    intro:
      "We use your information strictly to deliver, maintain, and improve the Dealio platform:",
    points: [
      "To enable customers to publish quotation requests and receive competitive proposals from verified enterprises.",
      "To verify enterprise identity (KYC) and bank account details before approving payout eligibility.",
      "To process customer payments securely, track deal completion confirmations, and release enterprise payouts.",
      "To deliver real-time notifications, status updates, and downloadable financial or payment reports.",
      "To prevent fraud, resolve disputes, and comply with applicable legal and financial regulations.",
    ],
  },
  {
    title: "3. Data Sharing & Third-Party Services",
    intro:
      "Dealio does not sell or rent your personal or business information to third parties. Data is shared only in the following cases:",
    points: [
      "Between the Customer and Enterprise involved in a quotation or accepted deal so they can communicate and fulfill the order.",
      "With trusted payment gateway partners (such as Razorpay) to process payments and verify transactions.",
      "With secure cloud storage providers to store uploaded attachments, KYC documents, and payout receipts.",
      "When required by law, court order, or regulatory authority.",
    ],
  },
  {
    title: "4. Data Security & Retention",
    intro:
      "We apply industry-standard security measures to protect your account and transaction data:",
    points: [
      "All platform traffic is encrypted in transit using HTTPS, and accounts are protected with secure token-based authentication.",
      "Access to sensitive KYC, bank account, and payment records is strictly restricted to authorized workflows.",
      "We retain account, quotation, and transaction records for as long as your account is active or as required for tax, audit, and legal compliance.",
    ],
  },
  {
    title: "5. Your Rights & Contact",
    intro: (
      <>
        You may review, update, or manage your profile and account settings at any time from your
        dashboard. If you have questions about this Privacy Policy or wish to request data updates
        or deletion, please contact our support team at{" "}
        <a href="mailto:dealio.connects@gmail.com" className="font-semibold text-[#244673] hover:underline">
          dealio.connects@gmail.com
        </a>
      </>
    ),
    points: [],
  },
];

export default function PrivacyPolicyPage() {
  const navigate = useNavigate();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F1D2F]">
      <div className="w-full px-4 sm:px-8 lg:px-14 py-8 sm:py-12 space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#244673] hover:underline cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>
          <Link to={APP_ROUTES.PUBLIC.HOME} className="shrink-0">
            <img src="/dealio-logo.png" alt="Dealio" className="h-8 w-auto object-contain" />
          </Link>
        </div>

        <div className="space-y-3 border-b border-slate-200 pb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#244673] tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            Your privacy is important to us. This Privacy Policy explains how Dealio collects,
            uses, stores, and protects your personal and business information when you use our platform.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {SECTIONS.map((section) => (
            <section key={section.title} className="py-6 first:pt-0 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-[#244673]">
                {section.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-5xl">
                {section.intro}
              </p>
              {section.points.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed max-w-5xl">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
