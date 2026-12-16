import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../constants/routes.constants";
import { ArrowLeft } from "lucide-react";
import { getPublicCommissionRate } from "../features/settings/services/platform-settings.service";

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    intro:
      "By accessing or using Dealio as a Customer or Enterprise, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, you should not use the platform.",
    points: [],
  },
  {
    title: "2. Eligibility",
    intro:
      "To use Dealio as a Customer or Enterprise, you must meet the following eligibility requirements:",
    points: [
      "You must provide accurate and valid information when creating and maintaining your account.",
      "Enterprises must provide genuine business or commercial information and be authorized to submit proposals and participate in transactions.",
      "You must use the platform for legitimate quotation requests, commercial proposals, and related activities.",
    ],
  },
  {
    title: "3. Accounts & Enterprise Verification",
    intro:
      "To maintain trust and security across the platform, all users must provide accurate and up-to-date information:",
    points: [
      "You are responsible for keeping your login credentials secure and for all activity under your account.",
      "Enterprises must complete KYC and bank account verification before receiving payouts.",
      "Dealio reserves the right to approve, reject, or suspend accounts that provide false or incomplete information.",
    ],
  },
  {
    title: "4. Quotations & Proposals",
    intro:
      "Dealio connects customers seeking products or services with verified enterprises:",
    points: [
      "Customers must provide clear and accurate product requirements, quantities, and delivery expectations.",
      "Enterprises are responsible for the pricing, delivery timelines, warranty, and replacement policies stated in their proposals.",
      "Once a customer accepts a proposal, both parties are expected to honor the agreed terms.",
    ],
  },
  {
    title: "5. Payments, Commission & Payouts",
    intro:
      "All deal payments are processed through Dealio to protect both customers and enterprises:",
    points: [
      "Customers pay the agreed proposal amount to the Dealio platform via our supported payment gateway.",
      "Dealio deducts the applicable platform commission rate from the deal amount.",
      "After the enterprise completes the order and the customer confirms deal completion, the net payable amount is transferred to the enterprise's verified bank account within 3 business days.",
    ],
  },
  {
    title: "6. Prohibited Conduct & Account Suspension",
    intro:
      "Users must use Dealio fairly and lawfully. The following actions are strictly prohibited:",
    points: [
      "Bypassing platform payments or attempting to settle deals off-platform after matching on Dealio.",
      "Submitting fraudulent documents, misleading proposals, or abusive messages.",
      "Attempting to disrupt, scrape, or gain unauthorized access to platform systems.",
    ],
  },
  {
    title: "7. Limitation of Liability & Contact",
    intro: (
      <>
        Dealio acts as a facilitator connecting customers and enterprises and is not liable for
        indirect or consequential damages arising from order fulfillment disputes. For questions
        regarding these Terms & Conditions, contact us at{" "}
        <a href="mailto:dealio.connects@gmail.com" className="font-semibold text-[#244673] hover:underline">
          dealio.connects@gmail.com
        </a>
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  const navigate = useNavigate();
  const [commissionRate, setCommissionRate] = useState<number | null>(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    getPublicCommissionRate()
      .then((res) => setCommissionRate(res.commissionRate))
      .catch(() => {});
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
            Terms & Conditions
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            These Terms & Conditions govern your use of the Dealio platform and outline the rules, responsibilities, 
            and obligations associated with our services, including quotation requests, proposals, payments, and enterprise payouts.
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
              {section.points && section.points.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed max-w-5xl">
                  {section.points.map((point) => (
                    <li key={point}>
                      {point === "Dealio deducts the applicable platform commission rate from the deal amount." && commissionRate !== null
                        ? `Dealio deducts a ${commissionRate}% platform commission rate from the deal amount.`
                        : point}
                    </li>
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

