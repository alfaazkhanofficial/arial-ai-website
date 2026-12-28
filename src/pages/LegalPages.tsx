import { useEffect } from 'react';
import {
  LegalList,
  LegalParagraph,
  LegalSection,
  LegalShell,
  LegalStrong,
  LegalSubheading,
} from '../components/PageShell';

const SupportEmailLink = () => (
  <a
    href="https://www.youtube.com/@TezBuilds/community"
    className="text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
  >
    youtube.com/@TezBuilds/community
  </a>
);

const ADDRESS = 'Built by Alfaaz Khan · github.com/alfaazkhanofficial/arial';

const TERMS_SECTIONS = [
  { id: 'agreement', title: 'Agreement to these Terms' },
  { id: 'eligibility', title: 'Eligibility' },
  { id: 'licence', title: 'Your licence and your plan' },
  { id: 'not-included', title: 'What your plan does not include' },
  { id: 'ai-connectivity', title: 'The AI service and fair use' },
  { id: 'voice-assistant', title: 'The voice assistant' },
  { id: 'nature', title: 'Nature of the product and intended use' },
  { id: 'acceptable-use', title: 'Acceptable use' },
  { id: 'legacy', title: 'Existing lifetime customers' },
  { id: 'payment', title: 'Pricing, payment, taxes and our reseller' },
  { id: 'refunds', title: 'Refunds' },
  { id: 'ip', title: 'Intellectual property' },
  { id: 'termination', title: 'Suspension and termination' },
  { id: 'warranties', title: 'Disclaimer of warranties' },
  { id: 'liability', title: 'Limitation of liability' },
  { id: 'indemnity', title: 'Indemnity' },
  { id: 'changes', title: 'Changes to the software and to these Terms' },
  { id: 'law', title: 'Governing law and disputes' },
  { id: 'general', title: 'General provisions' },
  { id: 'contact', title: 'How to contact us' },
];

export function TermsPage() {
  useEffect(() => {
    document.title = 'Terms & Conditions | Arial AI';
    window.scrollTo(0, 0);
  }, []);

  return (
    <LegalShell
      title="Terms & Conditions"
      effective="28 July 2026"
      updated="8 December 2026"
      sections={TERMS_SECTIONS}
      lede={
        <>
          <LegalParagraph>
            These Terms &amp; Conditions (the <LegalStrong>“Terms”</LegalStrong>) form a binding agreement between you and Arial AI, a sole proprietorship operated by Alfaaz Khan from Pakistan (<LegalStrong>“Arial AI”</LegalStrong>, <LegalStrong>“we”</LegalStrong>, <LegalStrong>“us”</LegalStrong> or <LegalStrong>“our”</LegalStrong>). They govern your access to and use of the Arial AI desktop software, the arialai.com website, and any related support channels and services (together, the <LegalStrong>“Services”</LegalStrong>).
          </LegalParagraph>
          <LegalParagraph>
            Please read them carefully before buying, subscribing or installing the software. They should be read together with our <LegalStrong>Privacy Policy</LegalStrong> and <LegalStrong>Refund Policy</LegalStrong>, both of which are incorporated into these Terms by reference.
          </LegalParagraph>
        </>
      }
      summary={[
        <>
          Arial AI is an <LegalStrong>experience first</LegalStrong>: an AI character that lives on your PC, talks with you and remembers you. It can help with everyday things on your computer, but it is <LegalStrong>not</LegalStrong> a work tool, a business-automation platform or a replacement for assistants like ChatGPT or Claude. If you need a tool for business or professional work, Arial is not the right purchase. Section 7 explains this in full.
        </>,
        <>
          Arial AI is sold mainly as a one-time <LegalStrong>Lifetime licence</LegalStrong> (Lifetime Free): one payment, nothing renews. It covers <LegalStrong>Generation 1</LegalStrong> of the desktop application for the life of that generation, with every update we release for it, on up to 3 computers. A future generation would be a separate product. Section 3.7 explains Lifetime in full.
        </>,
        <>
          Lifetime runs on <LegalStrong>your own AI provider API keys</LegalStrong>: your provider bills you directly for that usage, and we set no usage limits on it. New Lifetime customers get their <LegalStrong>first month of Arial Remote included</LegalStrong> (with the Basic plan&apos;s allowance), once per account. Lifetime also includes a <LegalStrong>small free daily Arial Remote allowance</LegalStrong> whenever you have no active plan or your plan&apos;s usage for the month has run out; it resets each day, it is not a plan, and we may change its size or end it (section 3.7). The Arial mobile app runs on our servers, so it needs a monthly plan.
        </>,
        <>
          <LegalStrong>Arial Remote</LegalStrong> is a <LegalStrong>monthly add-on to a Lifetime licence</LegalStrong>: two plans, Basic Free, Power Free, where the AI runs on our servers and you do <LegalStrong>not</LegalStrong> need an API key or an account with any AI provider. New customers start with Lifetime. If your account already holds, or has held, a Arial Remote plan of its own, nothing changes for you (section 3.8). The plans differ only in how much you can use. Every plan works on all of your Lifetime computers (section 3.4).
        </>,
        <>
          Each plan carries a <LegalStrong>daily</LegalStrong> and a <LegalStrong>monthly</LegalStrong> usage allowance. Our website shows how the plans compare, and the app shows how much of yours is left at any moment. Reaching a limit pauses new requests until it resets — it is not a fault, and it does not suspend your account.
        </>,
        <>
          A plan runs for the month you paid for. If you paid by <LegalStrong>card</LegalStrong>, it renews itself every month and your card is charged again until you cancel — you can cancel at any time before the next charge, from your account page. If you paid <LegalStrong>directly</LegalStrong> (JazzCash, bank transfer or crypto), nothing recurs: the plan simply ends unless you pay again. New Arial Remote plans are paid by <LegalStrong>card only</LegalStrong>; a plan already paid directly runs to the end of its month. Nothing is deleted when a plan ends.
        </>,
        <>
          You can pay for the Lifetime licence by <LegalStrong>card</LegalStrong>, or directly through JazzCash, bank transfer or crypto. <LegalStrong>Arial Remote plans are paid by card only</LegalStrong>; if you have no card, email us and we will help. Card payments are handled by <LegalStrong>Polar</LegalStrong>, our reseller and Merchant of Record — they take the payment, include any tax in the price shown, and issue your receipt. Card orders activate automatically; direct payments are verified by us.
        </>,
        <>
          A Lifetime licence is delivered the moment your payment is confirmed and is a <LegalStrong>final sale</LegalStrong>. A month of a plan that has started is not refundable. See our Refund Policy for the full position.
        </>,
        <>
          You are licensed to use the ready-made application — <LegalStrong>not</LegalStrong> its source code, and not the right to resell, rebrand or redistribute it. Custom development is not included.
        </>,
        'If you bought the earlier one-time licence, you keep it in full — and it now also works as a Lifetime licence in the current application. Section 9 says so and we will never change it.',
        'Our liability is limited, and these Terms are governed by the law of Pakistan.',
      ]}
    >
      <LegalSection id="agreement" num="1" title="Agreement to these Terms">
        <LegalParagraph>
          By completing a purchase, downloading, installing, activating or otherwise using the Services, you confirm that you have read and understood these Terms and that you agree to be bound by them. If you do not agree with any part of these Terms, you must not purchase, install or use the Services.
        </LegalParagraph>
        <LegalParagraph>
          If you are entering into these Terms on behalf of a company or other organisation, you represent that you have the authority to bind that organisation, and “you” refers to that organisation.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="eligibility" num="2" title="Eligibility">
        <LegalParagraph>
          You must be at least 18 years old, or the age of legal majority in your jurisdiction if that is higher, to purchase a licence or to use the Services. Arial AI includes companion characters and is intended for adults only. The Services are not directed at anyone under 18, and we do not knowingly sell licences to them or allow them to use the software.
        </LegalParagraph>
        <LegalParagraph>
          You are responsible for ensuring that your use of the Services is lawful in the country in which you live and from which you access them.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="licence" num="3" title="Your licence and your plan">
        <LegalParagraph>
          Arial AI is a desktop application for Microsoft Windows: an AI character with a voice-driven, cinematic interface, which can also carry out everyday actions on your computer when you ask (section 7). It is provided as a one-time <LegalStrong>Lifetime licence</LegalStrong> (section 3.7). <LegalStrong>Arial Remote</LegalStrong>, which runs the AI on our servers, is a <LegalStrong>monthly subscription</LegalStrong> that is added to a Lifetime licence (section 3.8). The Lifetime licence, the current plans and their prices are shown on our pricing page.
        </LegalParagraph>
        <LegalSubheading>3.1 Licence grant</LegalSubheading>
        <LegalParagraph>
          Subject to your compliance with these Terms and to your plan being paid and active (or your Lifetime licence being in effect), we grant you a personal, non-exclusive, non-transferable, non-sublicensable and revocable licence to install and use Arial AI for your own purposes. This is a licence to use the software; it is not a sale of the software itself or of any rights in it.
        </LegalParagraph>
        <LegalSubheading>3.2 Term, renewal and cancellation</LegalSubheading>
        <LegalParagraph>
          Your plan runs for the period you have paid for, normally one month. What happens at the end of that period depends on how you paid.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Card payments recur.</LegalStrong> A plan bought by card is a recurring monthly subscription: at the end of each period it renews automatically and your card is charged again for the next month, at our then-current price for that plan, until you cancel. You may cancel at any time before the next charge — open “Manage subscription” on your account page, which takes you to our reseller’s own customer portal. Cancelling stops future charges only: your access continues for the period you have already paid for, and ends when that period does.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Direct payments do not recur.</LegalStrong> Where you pay us directly through JazzCash, bank transfer or crypto, nothing is stored and nothing is taken automatically. The plan simply ends when the period is over, and you pay again if you want to continue. From 30 November 2026, new Arial Remote plans and renewals are sold by card only. A plan already paid directly runs to the end of the period paid for; to continue after that, you renew by card, or email us if you cannot pay by card.
        </LegalParagraph>
        <LegalParagraph>
          When a plan ends, either way, the application stops unlocking and you are simply no longer billed.
        </LegalParagraph>
        <LegalParagraph>
          Ending a plan does not delete anything. Your account, your chat history, your settings and any files Arial created on your computer remain exactly as they were, and start working again as soon as a plan is active.
        </LegalParagraph>
        <LegalSubheading>3.3 Usage limits</LegalSubheading>
        <LegalParagraph>
          Each plan carries a <LegalStrong>daily</LegalStrong> and a <LegalStrong>monthly</LegalStrong> usage allowance, and both are enforced by our servers. The plans differ in the size of that allowance: our website states how each plan compares with the Basic plan, and the Basic plan carries the smallest allowance we sell.
        </LegalParagraph>
        <LegalParagraph>
          Usage is measured by the work you ask the service to perform, not by counting messages or minutes. A single demanding request can therefore consume more of your allowance than several simple ones, and any comparison we publish between plans is necessarily approximate for that reason. Because of this, the authoritative figure is the one shown to you: Arial displays how much of your daily and monthly allowance you have used and how much remains, live, in the application’s Settings, together with the time at which each allowance next resets. You should treat that display as the record of your position at any moment.
        </LegalParagraph>
        <LegalParagraph>
          Reaching an allowance pauses new AI requests until it resets; it is not a suspension of your account, nothing is deleted and nothing is lost. Daily allowances reset each day and monthly allowances reset each month. Unused allowance does not carry over to the next day or month and cannot be transferred between accounts.
        </LegalParagraph>
        <LegalParagraph>
          We may adjust allowances from time to time. We will not reduce the allowance applicable to a period you have already paid for, and where we make a material reduction for future periods we will tell you before it takes effect so that you can decide whether to continue.
        </LegalParagraph>
        <LegalParagraph>
          You can change plan at any time, and the new allowance applies from the moment the change takes effect. For a plan paid by card, changes are made in our reseller’s customer portal, which shows you before you confirm when the change applies and any credit or additional charge that results. For a plan paid directly, contact us and we will apply the change for you.
        </LegalParagraph>
        <LegalSubheading>3.4 Devices</LegalSubheading>
        <LegalParagraph>
          With a Lifetime licence, you may be signed in on up to 3 computers at the same time, whichever plan you add to it, including the free first month (see section 3.7). An account with a plan and no Lifetime licence may be signed in on the number of computers its plan allows (2 on Basic, 3 on Power). Usage allowances belong to the account and are shared by all of its signed-in computers. Signing out on one computer frees that slot immediately. Your account, the email address it is linked to and its sign-in credentials are personal to you and must not be shared, published or transferred to another person.
        </LegalParagraph>
        <LegalSubheading>3.5 Updates and support</LegalSubheading>
        <LegalParagraph>
          Updates, fixes and improvements to Generation 1 are included for as long as your plan is active, and reach you automatically. We may also offer optional premium features or add-ons, sold separately; you never need them to keep using what your plan already includes. A later generation of the application is a separate product (see section 3.7). Your plan also includes support through our official WhatsApp channel and access to our community group, during reasonable hours and on a best-efforts basis. We do not operate an email ticketing system for technical support, although you may always write to us at the address in section 20.
        </LegalParagraph>
        <LegalSubheading>3.6 Extra usage (prepaid balance)</LegalSubheading>
        <LegalParagraph>
          Where we offer it on your account, you may add a prepaid <LegalStrong>extra usage</LegalStrong> balance. It is an optional addition to a plan, not a plan in itself: it is used only after the daily or monthly allowance of your active plan has been reached, and only while you have switched it on. While it is switched off, or while you have no active plan, nothing is spent from it and the balance is kept for you.
        </LegalParagraph>
        <LegalParagraph>
          Extra usage is measured in the same way as your plan allowance (section 3.3) but is charged at our extra-usage rate, which is higher than the rate built into a plan. The balance and the amount spent are shown to you in dollars on your account page and in the application. You may set a spending cap per billing period, and you may switch extra usage off at any time.
        </LegalParagraph>
        <LegalParagraph>
          A prepaid balance is not refundable once added, except where our Refund Policy or applicable mandatory consumer law provides otherwise; it cannot be withdrawn as cash, transferred to another account or applied to a plan payment. It does not expire while your account exists, but it may be forfeited if your account is terminated under section 13 for a breach of these Terms. We may adjust the extra-usage rate for future use on notice to you; a change never applies to usage already made.
        </LegalParagraph>
        <LegalSubheading>3.7 Lifetime licence</LegalSubheading>
        <LegalParagraph>
          The <LegalStrong>Lifetime licence</LegalStrong> is bought with a single payment. Nothing renews and nothing is charged again. It gives you the licence in section 3.1 to use Generation 1 of the Arial AI desktop application (“Arial AI Gen 1”) on the email address it was bought on, without an active plan, for as long as we continue to make Generation 1 available. “Lifetime” refers to the life of that product generation, not of the purchaser. Every update we publish for Generation 1 is included. Optional premium features or add-ons that we sell separately are not part of the licence.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Future generations.</LegalStrong> A later generation of the application (for example Generation 4) is a separate product. It is not included in a Generation 1 Lifetime licence, and we may offer it on different terms. All plans and Lifetime licences currently sold are for Generation 1.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Your own API keys.</LegalStrong> Without an active plan, the application’s AI features run on API keys that you create with third-party AI providers supported by the application and enter in its Settings. Those keys are stored on your computer and are sent only to the provider they belong to, not to us. Your use of each provider is governed by that provider’s own terms, and the provider bills you directly for it: we set no usage limits on your own keys, we do not meter or see that usage, and we are not responsible for its cost, for a provider changing or withdrawing a model, or for a provider’s availability. Features that exist only on our servers — including the Arial mobile app — require an active plan.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Included first month.</LegalStrong> A new Lifetime purchase includes one month of Arial Remote at no charge, with the usage allowance of the Basic plan, starting when the Lifetime licence is activated, so that you can use the application before setting up any keys. It is given once per account; it is not given where the account has already received it or already has an active plan, it has no cash value, it cannot be extended or transferred, and it ends automatically without any charge. After it ends, the application keeps working on your own keys and on the free daily allowance below.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Free daily allowance.</LegalStrong> While your Lifetime licence is in effect and you have no active plan, or your plan&apos;s usage for the month has run out (including the usage of an included free month), your account receives a small allowance of Arial Remote usage each day at no charge, so that the application can run on our servers without your own keys. It resets once a day, unused allowance does not carry over, and the application shows how much of it you have used. It is not a plan, it has no cash value, it is shared by all of your signed-in computers, and it does not include a monthly plan&apos;s usage. We may change its size, limit the features it covers, or end it at any time.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Plans on top of Lifetime.</LegalStrong> You may add any plan at any time. While a plan is active the application can also run on our servers, and sections 3.2 to 3.6 and 5 apply to that plan. Starting, changing, cancelling or ending a plan never affects your Lifetime licence.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Devices.</LegalStrong> A Lifetime licence may be signed in on up to 3 computers at the same time, or the number your active plan allows if that is higher.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Refunds.</LegalStrong> The Lifetime licence is delivered the moment your payment is confirmed and is a final sale, on the terms of our Refund Policy. If a Lifetime payment is refunded or reversed, the Lifetime licence and any included month that came with it end; a plan you paid for separately is not affected.
        </LegalParagraph>
        <LegalSubheading>3.8 Who can buy a Arial Remote plan</LegalSubheading>
        <LegalParagraph>
          A new Arial Remote plan can be bought on an account that holds a Lifetime licence. A new customer starts with the Lifetime licence, which includes the first month of Arial Remote (section 3.7), and can add a plan after that.
        </LegalParagraph>
        <LegalParagraph>
          <LegalStrong>Existing Arial Remote customers.</LegalStrong> If your account already holds, or has held, a Arial Remote plan of its own (not the month included with Lifetime), nothing changes for you: you may renew it, change it or buy it again, and while it is active it unlocks the application exactly as before, with or without a Lifetime licence.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="not-included" num="4" title="What your plan does not include">
        <LegalParagraph>
          Your plan is a licence to use the ready-made Arial AI application. So that there is no misunderstanding about scope, it does not include any of the following:
        </LegalParagraph>
        <LegalList>
          <li>
            <LegalStrong>Source code.</LegalStrong> The application’s source code is not supplied, not accessible and not for sale.
          </li>
          <li>
            <LegalStrong>Resale, rebranding or redistribution rights.</LegalStrong> You may not resell, rent, lease, sub-license, rebrand, white-label or redistribute the software in any form, whether or not for profit.
          </li>
          <li>
            <LegalStrong>Custom development.</LegalStrong> No bespoke features, integrations, modifications or client-specific builds are included, and none are promised as part of the purchase price.
          </li>
          <li>
            <LegalStrong>Unlimited use.</LegalStrong> Every plan — including the largest one — carries a daily and a monthly allowance, as described in section 3.3. No plan is a licence to run the service without limit, and allowances are not transferable between days, months or accounts.
          </li>
          <li>
            <LegalStrong>A permanent licence through a plan.</LegalStrong> Access through a plan lasts for as long as the plan is active. A licence that does not depend on a plan is available only as the Lifetime licence described in section 3.7.
          </li>
          <li>
            <LegalStrong>Arial Remote on Lifetime alone.</LegalStrong> Lifetime does not include use of our servers beyond the included first month (section 3.7); that requires an active plan.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection id="ai-connectivity" num="5" title="The AI service and fair use">
        <LegalParagraph>
          The artificial-intelligence service that powers Arial AI is provided by us as part of your plan and runs on our servers. You do not need an account with any AI provider, you do not need an API key, and there is nothing for you to configure or pay for separately.
        </LegalParagraph>
        <LegalParagraph>
          This section describes our service on a plan. When a Lifetime licence is used without an active plan, the AI runs on your own API keys instead, and section 3.7 applies to that use.
        </LegalParagraph>
        <LegalSubheading>5.1 Metering</LegalSubheading>
        <LegalParagraph>
          Usage is measured on our servers and counted against your plan&apos;s daily and monthly allowance. Those measurements are our record of your usage, and they are reported back to you in the application’s Settings so that your position is visible to you at all times rather than only at the point where a limit is reached. If you believe a measurement is wrong, contact us and we will look into it.
        </LegalParagraph>
        <LegalSubheading>5.2 Fair use</LegalSubheading>
        <LegalParagraph>
          Plans are sold for use by one person. Sharing an account between people, reselling access, automating requests at machine speed, or otherwise using the service in a way that is inconsistent with normal personal use is a breach of these Terms and may lead to suspension under section 13.
        </LegalParagraph>
        <LegalSubheading>5.3 Underlying providers</LegalSubheading>
        <LegalParagraph>
          We deliver the service using models operated by third parties. Which models we use, and how we route requests between them, is our decision and may change at any time — including for performance, cost or availability reasons — provided the service you receive remains materially as described. Interruption at an underlying provider may affect availability; we work to minimise it, but we do not control it.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="voice-assistant" num="6" title="The voice assistant">
        <LegalParagraph>
          On a plan, the built-in voice assistant runs on our servers as part of your plan. There is nothing to set up and no separate account or key involved. On Lifetime without a plan, it runs on your own AI provider API keys under section 3.7.
        </LegalParagraph>
        <LegalParagraph>
          Continuous voice sessions reconnect periodically, and response times can vary with load on the underlying model. Voice usage counts against the same plan allowance as everything else. By subscribing you acknowledge that voice performance depends on live third-party models, and that normal variation in that performance is not a defect in Arial AI.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="nature" num="7" title="Nature of the product and intended use">
        <LegalParagraph>
          Arial AI is designed and sold as an experience first: an AI character with a voice and a personality, inside a futuristic desktop interface. It can help with everyday things on your computer, but that help supports the experience — it is not what the product is built or sold for. To ensure you have the right expectations before purchasing, the product&apos;s sweet spot and limitations are clearly defined below.
        </LegalParagraph>
        <div className="my-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-1)]">
          <table className="w-full text-left text-[0.9rem] text-[var(--text-secondary)]">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-white/[0.02]">
                <th className="px-5 py-4 font-semibold text-white/90 w-1/2">
                  <span className="text-emerald-400 mr-2">+</span> Best for
                </th>
                <th className="px-5 py-4 font-semibold text-white/90 border-l border-[var(--border-subtle)] w-1/2">
                  <span className="text-red-400 mr-2">-</span> Not designed for
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              <tr className="divide-x divide-[var(--border-subtle)]">
                <td className="px-5 py-3 align-top">Sci-fi experience lovers</td>
                <td className="px-5 py-3 align-top">Heavy or repetitive bulk operations</td>
              </tr>
              <tr className="divide-x divide-[var(--border-subtle)]">
                <td className="px-5 py-3 align-top">Tech enthusiasts, creators, and learners</td>
                <td className="px-5 py-3 align-top">Industrial or enterprise-scale processing</td>
              </tr>
              <tr className="divide-x divide-[var(--border-subtle)]">
                <td className="px-5 py-3 align-top">Voice-driven personal PC interaction</td>
                <td className="px-5 py-3 align-top">Unattended mission-critical automation</td>
              </tr>
              <tr className="divide-x divide-[var(--border-subtle)]">
                <td className="px-5 py-3 align-top">Fast everyday tasks and exploration</td>
                <td className="px-5 py-3 align-top">Guaranteed AI accuracy or business results</td>
              </tr>
              <tr className="divide-x divide-[var(--border-subtle)]">
                <td className="px-5 py-3 align-top">People who want an AI with a voice, a personality and a memory</td>
                <td className="px-5 py-3 align-top">Mac users (macOS is currently not supported)</td>
              </tr>
              <tr className="divide-x divide-[var(--border-subtle)]">
                <td className="px-5 py-3 align-top">Company, conversation and a PC that feels alive</td>
                <td className="px-5 py-3 align-top">Replacing ChatGPT, Claude or other work tools (writing, research, coding, business)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <LegalParagraph>
          <LegalStrong>The characters are virtual.</LegalStrong> The characters in Arial AI are virtual personalities created by AI. They are not real people, they can be wrong, and nothing they say is professional advice (medical, legal, financial or otherwise). A character is not a substitute for real-world support: if you are going through a difficult time or are thinking about harming yourself, please contact your local emergency number or a crisis helpline, or someone you trust.
        </LegalParagraph>
        <LegalParagraph>
          By purchasing, you acknowledge that you are licensing the software as an AI character experience, with everyday assistance as a supporting feature, rather than as a work tool or for bulk utility work, and that suitability for such work or guaranteed business results is not part of what is being sold.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="acceptable-use" num="8" title="Acceptable use">
        <LegalParagraph>
          You agree to use the Services lawfully and responsibly. You must not use them to break any law or regulation; to infringe anyone’s intellectual-property, privacy or other rights; to access, monitor or interfere with a computer, account or network you are not authorised to use; to create or distribute malware; to send spam or other unsolicited bulk messages; or to generate or distribute content that is unlawful, defamatory, harassing or abusive.
        </LegalParagraph>
        <LegalParagraph>
          You must also not copy, modify, translate, reverse-engineer, decompile or disassemble the software, attempt to derive its source code, remove or obscure any proprietary notice, circumvent or tamper with its licensing, activation or security mechanisms, or share your licence with others. These restrictions apply except to the extent that applicable law expressly prohibits us from imposing them.
        </LegalParagraph>
        <LegalParagraph>
          Because the software can control your computer, you remain responsible for the commands you give it and for the consequences of those commands, including the movement, modification or deletion of your files. We recommend keeping regular backups of anything important.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="legacy" num="9" title="Existing lifetime customers">
        <LegalParagraph>
          Arial AI was previously sold as a one-time purchase with a permanent licence, alongside Source Code and Enterprise plans. Source Code and Enterprise are not sold any more, and the one-time licence was replaced by the Lifetime licence in section 3.7. None of this changes anything for anyone who already bought: <LegalStrong>every purchase completed before that date keeps in full the entitlements it was sold with.</LegalStrong>
        </LegalParagraph>
        <LegalParagraph>
          If you bought the earlier one-time licence, your copy of the application remains yours permanently. It continues to work exactly as it did on the day you bought it — with your own AI provider account or API key, without usage limits set by us, and without any monthly fee. In addition, your earlier licence is recognised as a Lifetime licence in the current application on the same email address, with your own API keys, on the terms of section 3.7 — except that the included first month applies only to new Lifetime purchases. You do not need a plan. Source Code and Enterprise customers likewise retain every right granted by their original licence.
        </LegalParagraph>
        <LegalParagraph>
          A plan is optional for you. Subscribing is not required, and not subscribing takes nothing away from you.
        </LegalParagraph>
        <LegalParagraph>
          If you are an existing customer and have any question about your entitlements, contact us on WhatsApp or at <SupportEmailLink /> and quote this section — it applies to you.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="payment" num="10" title="Pricing, payment, taxes and our reseller">
        <LegalParagraph>
          Plan and Lifetime prices are displayed on our website — in Pakistani Rupees for visitors in Pakistan and in US Dollars elsewhere. We may change our prices at any time, but a change never applies to a period you have already paid for.
        </LegalParagraph>
        <LegalParagraph>
          There are two ways to pay, and they work differently. Which one you use determines who you are contracting with for the payment, who accounts for the tax, and who handles a refund. Everything else in these Terms — your licence, what you may do with the software, and our obligations to you — is the same either way.
        </LegalParagraph>
        <LegalSubheading>Card payment — Polar as Merchant of Record</LegalSubheading>
        <LegalParagraph>
          Card payments are processed by <LegalStrong>Polar Software, Inc.</LegalStrong> (<LegalStrong>“Polar”</LegalStrong>), which acts as our authorised online reseller and <LegalStrong>Merchant of Record</LegalStrong> for that transaction. This means Polar, and not Arial AI, is the seller of record for the payment itself: Polar takes the payment, issues the receipt or invoice, calculates, collects and remits any VAT, sales tax or equivalent charge that your country requires, and handles order-related billing enquiries and returns. Your payment contract for a card order is therefore with Polar, while these Terms continue to govern your licence to use the software.
        </LegalParagraph>
        <LegalParagraph>
          For card orders the price shown at checkout is the total amount payable. Any applicable tax is <LegalStrong>included</LegalStrong> in that amount and is itemised separately on the order breakdown — neither we nor Polar will add tax on top afterwards. Your own bank or card issuer may still apply a currency-conversion or foreign-transaction fee, which is outside the control of both Polar and us.
        </LegalParagraph>
        <LegalParagraph>
          Card orders are fulfilled automatically. Your plan starts on the email address of the account you are signed in with when you begin checkout, normally within seconds of payment — you do not need to send us anything or contact us at all. A card plan is a recurring monthly subscription and renews automatically until you cancel it, as set out in section 3.2; you can cancel at any time before the next charge from your account page. A Lifetime purchase is a single payment and never recurs.
        </LegalParagraph>
        <LegalSubheading>Direct payment — made to us</LegalSubheading>
        <LegalParagraph>
          We also accept payment directly through the local and alternative methods listed at checkout, which currently include JazzCash, bank transfer, USDT, Binance Pay and Redot Pay. For these orders Arial AI is the seller and the payment is made to us. You send us your payment confirmation and the email address you want the plan or Lifetime licence on, we verify the payment, and we then activate it on that address and confirm by email. Direct payments do not recur: when a plan’s month ends, nothing is taken automatically and you simply pay again if you want to continue. A Lifetime licence paid directly is a single payment, like any other. Direct payment is offered for the Lifetime licence only: <LegalStrong>Arial Remote plans are sold by card only</LegalStrong>. If you cannot pay by card, email us and we will help you.
        </LegalParagraph>
        <LegalParagraph>
          Prices for direct payments are exclusive of any tax, duty, bank charge, network fee or currency-conversion cost that your payment provider or local law may impose; where such an amount applies to you, it is your responsibility.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="refunds" num="11" title="Refunds">
        <LegalParagraph>
          A plan gives you immediate access to a metered service, so a month that has started is not refundable, and a Lifetime licence is a final sale once delivered (section 3.7), except where our Refund Policy or applicable mandatory consumer law provides otherwise. You can stop at any time and simply not be charged again. The full position — including how we handle failed delivery, duplicate payments and payment disputes — is set out in our Refund Policy, which forms part of these Terms.
        </LegalParagraph>
        <LegalParagraph>
          The same applies to a prepaid extra usage balance (section 3.6): once added it is not refundable, save as the Refund Policy or mandatory law provides. Where a refund of an extra usage payment is nonetheless made, the refunded amount is deducted from your balance, and any part of it that had already been used remains owed.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="ip" num="12" title="Intellectual property">
        <LegalParagraph>
          The software and everything in it — including its source code, architecture, algorithms, interface design, design system, visual and audio assets, documentation, and the Arial AI name and logo — is owned by Arial AI and its licensors and is protected by copyright, trade-mark and other intellectual-property laws. All rights not expressly granted to you in section 3 are reserved.
        </LegalParagraph>
        <LegalParagraph>
          You retain ownership of your own content: the files, prompts, commands and data you use with the software remain yours, and we claim no ownership over them. Any feedback or suggestion you choose to send us may be used freely to improve the product, without obligation or compensation to you.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="termination" num="13" title="Suspension and termination">
        <LegalParagraph>
          You may stop using the software at any time by uninstalling it. We may suspend or terminate your licence if you materially breach these Terms — in particular if you share, resell or tamper with your licence, use the software unlawfully, or initiate a fraudulent payment dispute. Where the breach is capable of being remedied and the circumstances allow, we will normally contact you first and give you a reasonable opportunity to put it right.
        </LegalParagraph>
        <LegalParagraph>
          On termination your right to use the software ends and you must uninstall it. Sections that by their nature should survive — including intellectual property, disclaimers, limitation of liability, indemnity and governing law — continue to apply after termination.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="warranties" num="14" title="Disclaimer of warranties">
        <LegalParagraph>
          The Services are provided “as is” and “as available”. To the fullest extent permitted by law, we disclaim all warranties, conditions and representations of any kind, whether express, implied or statutory, including any implied warranty of merchantability, satisfactory quality, fitness for a particular purpose, accuracy and non-infringement.
        </LegalParagraph>
        <LegalParagraph>
          We do not warrant that the software will be uninterrupted, error-free or free of harmful components, that it will be compatible with every hardware or software configuration, that AI responses or automated actions will be accurate, complete or suitable for any particular purpose, or that it will produce any specific outcome or business result. Nothing in this section limits any right you have under mandatory consumer-protection law that cannot lawfully be excluded.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="liability" num="15" title="Limitation of liability">
        <LegalParagraph>
          To the fullest extent permitted by law, Arial AI will not be liable for any indirect, incidental, special, consequential, exemplary or punitive damages, or for any loss of profit, revenue, business, goodwill, data or anticipated savings, arising out of or in connection with the Services, whether based in contract, tort, negligence, strict liability or any other legal theory, and whether or not we were advised of the possibility of such loss.
        </LegalParagraph>
        <LegalParagraph>
          In particular, and without limiting the above, we are not liable for charges billed to you by a third-party AI or payment provider, for changes to or interruption of any third-party service, or for loss or corruption of data resulting from commands you issue to the software.
        </LegalParagraph>
        <LegalParagraph>
          Our total aggregate liability arising out of or relating to the Services will not exceed the amount you actually paid us for your licence. Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, for fraud or fraudulent misrepresentation, or for any other liability that cannot lawfully be excluded or limited.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="indemnity" num="16" title="Indemnity">
        <LegalParagraph>
          You agree to indemnify and hold harmless Arial AI and its owner against any claim, demand, loss, liability, cost or expense (including reasonable legal fees) arising from your breach of these Terms, your misuse of the Services, your violation of any law, or your infringement of the rights of any third party.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="changes" num="17" title="Changes to the software and to these Terms">
        <LegalParagraph>
          We continue to develop the software and may add, change or remove features, and may modify these Terms, at any time. When we make a material change to these Terms we will update the “Effective” date at the top of this page and, where the change significantly affects your rights, take reasonable steps to notify you through the website or our support channels.
        </LegalParagraph>
        <LegalParagraph>
          Changes apply prospectively from the date they take effect. They will not retroactively reduce the entitlements of a purchase already completed, and they will never override section 9. Continuing to use the Services after a change takes effect means you accept the revised Terms; if you do not accept them, you should stop using the Services.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="law" num="18" title="Governing law and disputes">
        <LegalParagraph>
          These Terms and any dispute arising out of or in connection with them or the Services are governed by the laws of the Islamic Republic of Pakistan, without regard to its conflict-of-law rules. The competent courts of Pakistan have exclusive jurisdiction, except that if you are a consumer resident elsewhere, you keep the benefit of any mandatory protection and any right to bring proceedings in the courts of your country of residence where local law grants you that right and it cannot be waived by agreement.
        </LegalParagraph>
        <LegalParagraph>
          Before starting formal proceedings, we ask that you contact us at <SupportEmailLink /> so that we have a fair opportunity to resolve the matter directly. Most issues are settled quickly this way.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="general" num="19" title="General provisions">
        <LegalParagraph>
          These Terms, together with the Privacy Policy and the Refund Policy, constitute the entire agreement between you and Arial AI regarding the Services and supersede any prior understanding or communication about them. If any provision is held to be invalid or unenforceable, that provision will be limited or severed to the minimum extent necessary and the remaining provisions will continue in full force.
        </LegalParagraph>
        <LegalParagraph>
          Our failure to enforce any provision is not a waiver of our right to enforce it later. You may not assign or transfer these Terms or your licence without our prior written consent; we may assign them in connection with a merger, acquisition or sale of assets. Neither party is liable for a failure to perform caused by events beyond its reasonable control, including internet or power failure, third-party service outage, natural disaster or government action. Nothing in these Terms creates a partnership, joint venture, agency or employment relationship between us. These Terms are written in English; any translation is provided for convenience and the English version prevails.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="contact" num="20" title="How to contact us">
        <LegalParagraph>
          Arial AI is operated by Alfaaz Khan, {ADDRESS}. For questions about these Terms, licensing or partnerships, write to <SupportEmailLink />. For help with installation, activation or day-to-day use, please use our official WhatsApp support channel, which is the fastest way to reach us.
        </LegalParagraph>
      </LegalSection>
    </LegalShell>
  );
}

const PRIVACY_SECTIONS = [
  { id: 'introduction', title: 'Introduction and scope' },
  { id: 'who-we-are', title: 'Who we are' },
  { id: 'what-we-collect', title: 'Information we collect' },
  { id: 'how-we-use', title: 'How we use your information' },
  { id: 'legal-bases', title: 'Legal bases for processing' },
  { id: 'on-device', title: 'Your conversations and content' },
  { id: 'cookies', title: 'Cookies and similar technologies' },
  { id: 'sharing', title: 'How we share information' },
  { id: 'processors', title: 'Service providers we rely on' },
  { id: 'transfers', title: 'International data transfers' },
  { id: 'retention', title: 'How long we keep information' },
  { id: 'security', title: 'How we protect information' },
  { id: 'rights', title: 'Your privacy rights' },
  { id: 'california', title: 'Notice to California residents' },
  { id: 'marketing', title: 'Marketing communications' },
  { id: 'children', title: 'Children’s privacy' },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact and complaints' },
];

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy | Arial AI';
    window.scrollTo(0, 0);
  }, []);

  return (
    <LegalShell
      title="Privacy Policy"
      effective="7 December 2026"
      updated="7 December 2026"
      sections={PRIVACY_SECTIONS}
      lede={
        <>
          <LegalParagraph>
            People talk to Arial AI about their lives, their work and the things on their mind. We treat what you share the way you would want a trusted friend to: it is yours. This policy explains, in plain language, what Arial AI needs in order to work, what it keeps and for how long, what it never does, and the control you have at every step.
          </LegalParagraph>
          <LegalParagraph>
            It covers arialai.com, buying a licence, our support channels and the Arial AI desktop application. It is deliberately specific: where we name a provider, it is because we really use it.
          </LegalParagraph>
        </>
      }
      summary={[
        <>
          <LegalStrong>Your conversations are yours.</LegalStrong> We never sell your data, we never use it to train AI models, and we never use what you tell Arial AI for advertising.
        </>,
        <>
          <LegalStrong>Your private life stays on your computer.</LegalStrong> Your files, your chat history, Arial AI’s memory of you and your face print are kept on your own computer, not on our servers (section 6).
        </>,
        <>
          <LegalStrong>Your words travel securely and briefly.</LegalStrong> To reach the AI, what you say passes over an encrypted connection through Arial AI’s gateway on Google’s servers and is handed straight to the AI model. We keep no recordings. On a Arial plan, a short, cleaned-up note of each request is kept for a few days — never more than seven — and a brief summary of the task stays with your account, so we can see where Arial AI needs to improve. On your own API keys, we keep none of it (section 6.2).
        </>,
        <>
          <LegalStrong>You stay in control.</LegalStrong> Awareness — Arial AI noticing what you are doing and speaking first — and the camera are both on by default, and each has its own switch. When they look, a screenshot or photo is sent to the AI model and is not stored. You can view, edit, pause or export Arial AI’s memory at any time (sections 6.5 to 6.7).
        </>,
        'We collect only what we need to sell, deliver and support your licence: your name, email, WhatsApp number and the payment confirmation you send us. The desktop app also tells us your age and setup answers from first launch, which character you use, and when it was opened (section 3).',
        'On the website we use Google Analytics 4, the Meta Pixel and the TikTok Pixel to see which pages work and whether our advertising is working, and we keep our own anonymous visit count (no names, emails or IP addresses).',
        <>
          You can ask us to show, correct or delete your information at any time by emailing <SupportEmailLink />. It is free, and we reply within thirty days.
        </>,
      ]}
    >
      <LegalSection id="introduction" num="1" title="Introduction and scope">
        <LegalParagraph>
          This policy applies to personal information we handle as a controller — that is, information we decide the purpose and means of processing for. It covers our website, our checkout and order process, our support channels, and the account and licensing system behind the desktop application.
        </LegalParagraph>
        <LegalParagraph>
          It also covers the AI service behind the application. Section 6 explains exactly how your words reach the AI, what we keep and for how long, and what never leaves your computer.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="who-we-are" num="2" title="Who we are">
        <LegalParagraph>
          Arial AI is a sole proprietorship operated by Alfaaz Khan from {ADDRESS}. For the purposes of the EU and UK General Data Protection Regulation, Alfaaz Khan is the data controller for the information described in this policy. You can reach us at any time at <SupportEmailLink /> or through our official WhatsApp channel.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="what-we-collect" num="3" title="Information we collect">
        <LegalSubheading>3.1 Information you give us</LegalSubheading>
        <LegalParagraph>
          When you buy a licence or contact us, we collect the details needed to complete and support that purchase: your name, email address, WhatsApp or phone number, the plan purchased, the payment method you used, and the payment confirmation or screenshot you send us. Where a payment is confirmed by hand, that confirmation may include a transaction reference, the paying account name and the amount and date of the transfer.
        </LegalParagraph>
        <LegalParagraph>
          If you pay by card, your card details go to <LegalStrong>Polar</LegalStrong> and never to us. What comes back to us is the order record — your email address, the amount, the currency and Polar’s order and customer references — which we use to activate your access and to keep the sale in our accounts. See section 9 for what Polar does with your data.
        </LegalParagraph>
        <LegalParagraph>
          When you first set up the desktop application, it sends us the name, age and WhatsApp number you enter, the character you pick, and your answers to the short setup questions. We use them to support you, to understand who Arial is for, and to improve the setup.
        </LegalParagraph>
        <LegalParagraph>
          Your setup choices also include the age you give the character, the kind of name it calls you by (for example your own name, or a word you typed yourself — we receive only the kind, never the words you type) and its look. While you go through setup, the application also tells us which setup screens you reached and how long each one took, so we can see where setup is confusing. Before you sign in, these screen records carry only an anonymous identifier for your computer — no name and no email.
        </LegalParagraph>
        <LegalParagraph>
          If you write to us for support, sign up for updates, submit feedback about the app, or request an invoice, we also collect the content of those messages and anything you choose to include in them.
        </LegalParagraph>
        <LegalSubheading>3.2 Information we collect automatically</LegalSubheading>
        <LegalParagraph>
          When you browse the website we collect standard technical and usage information: your IP address and the approximate city or country derived from it, browser and device type, operating system, referring page, the pages you view, and how long you spend on them. We also detect your country in order to display prices in the appropriate currency. When you use the desktop application, we process the licence and activation data needed to verify your entitlement: your account identifier, an identifier for each computer you sign in on, the application version and operating system, and the number of devices activated. The application also tells us which character you are currently using and whether you chose it yourself — only the type of character, never a name you gave it or instructions you wrote for it.
        </LegalParagraph>
        <LegalSubheading>3.3 Information from other sources</LegalSubheading>
        <LegalParagraph>
          We may receive limited information from the advertising and analytics platforms described in section 7 — for example, that a visit originated from a particular advertisement — and from payment or messaging platforms when you contact or pay us through them. If you sign in with Google, Google shares your name, email address and profile picture with us.
        </LegalParagraph>
        <LegalSubheading>3.4 Application usage measurement</LegalSubheading>
        <LegalParagraph>
          Each time the desktop application starts, it records that it was opened. That record contains your account email address, an anonymous identifier for the installation, the version of the application, your operating system, the time it opened, and how long the session lasted. We use it only to understand how many people use Arial AI and whether customers keep using it after purchase.
        </LegalParagraph>
        <LegalParagraph>
          When the assistant carries out a task on your computer, the application also sends a short record of how that task went: whether it finished, failed or was stopped by you, the type of error if one occurred (for example, a rate limit from an AI provider), how many steps it took, the names of the assistant’s built-in tools it used and how many of them returned an error, how long it took, which voice assistant handled it, and whether it ran on a Arial plan or on your own API key. This record is sent whether you use a Arial plan or your own key, together with your account email address, the anonymous installation identifier and the application version. We use it only to find and fix the places where the assistant struggles.
        </LegalParagraph>
        <LegalParagraph>
          Neither record captures what you do inside the application. No prompt or command text, no voice or audio, no screen content, no file or folder names, no tool inputs or outputs, no error messages and no conversation history is ever included. The records are stored on our own infrastructure and are not shared with any advertising or analytics company. There is currently no separate switch for them inside the application; if you object to them, write to us and we will delete the records linked to your account. The separate, brief usage summaries we keep on a Arial plan are described in section 6.2.
        </LegalParagraph>
        <LegalSubheading>3.5 The support assistant on this website</LegalSubheading>
        <LegalParagraph>
          The website offers an AI support assistant that answers questions about the product from our published pages. When you send it a message, that message and the assistant’s reply are sent to <LegalStrong>Anthropic</LegalStrong>, the provider of the underlying AI model, so that a reply can be generated. We also keep a copy of the conversation, together with the page you started it on, the approximate country the request came from, your browser’s user-agent string, and a one-way cryptographic hash of your IP address. We store the hash rather than the address itself so that we can prevent abuse of the service without holding a record of where you connected from.
        </LegalParagraph>
        <LegalParagraph>
          We use these conversations for one purpose: to understand what visitors ask and to improve the answers the assistant gives. They are not used for advertising and are not sold or shared with anyone beyond the providers listed in section 9. Anthropic processes the message in order to return a reply and does not use it to train its models.
        </LegalParagraph>
        <LegalParagraph>
          The assistant is not a place for personal or sensitive information. It is instructed never to ask for payment details, passwords, identity documents or one-time codes, and you should not enter them. If a question concerns your own order or account, the assistant will direct you to a member of our team, who can verify your identity properly. Using the assistant is entirely optional — every page also offers email and WhatsApp.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="how-we-use" num="4" title="How we use your information">
        <LegalParagraph>
          We use personal information to operate our business and to deliver what you have asked for. Specifically, we use it to process your order, verify your payment and prevent fraud; to issue, activate and manage your licence and enforce its device limit; to provide support and to keep continuity in a conversation across sessions; to send transactional messages such as order confirmations, invoices, download links and update notices; to keep proper business, accounting and tax records; to understand how the website and application are used so that we can improve them; to measure the effectiveness of our advertising; and to protect the security and integrity of our systems and to comply with legal obligations.
        </LegalParagraph>
        <LegalParagraph>
          We do not use your personal information to train artificial-intelligence models, and we do not sell it or rent it to anyone.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="legal-bases" num="5" title="Legal bases for processing">
        <LegalParagraph>
          If you are in the European Economic Area or the United Kingdom, we rely on the following legal bases. We process order, licensing and support data because it is necessary to perform our contract with you. We process security, fraud-prevention, analytics and product-improvement data on the basis of our legitimate interests in running and protecting a viable business, balanced against your rights. We use website analytics and advertising measurement (section 7) on the same basis, and you can object to them at any time with the opt-out controls described there. We rely on your consent for marketing email, which you may withdraw at any time. And we process certain records because we are legally obliged to, for example for accounting and tax purposes.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="on-device" num="6" title="Your conversations and content">
        <LegalParagraph>
          People share personal things with Arial AI, so this section is written to be exact. In short: your files, history and memories live on your computer; what the AI needs in order to answer you travels securely; and the little we hold onto is cleaned first, never sold, never used for advertising and never used to train AI.
        </LegalParagraph>
        <LegalSubheading>6.1 What stays on your computer</LegalSubheading>
        <LegalParagraph>
          Your files, folders and applications stay on your machine. When Arial opens a document, finds a file or creates a folder for you, it does so on your computer, and we do not upload, copy or index your files. Your local chat history, settings and Arial’s memory (section 6.6) also stay on your computer.
        </LegalParagraph>
        <LegalParagraph>
          Two things do leave it, because the AI cannot answer without them. When you ask Arial to read a file, or attach one, the part it needs is sent to the AI model with your request. And when Arial looks at your screen — to answer a question about what is in front of you, to carry out something you asked, or through Awareness (section 6.5) — it takes a screenshot and sends it to the AI model in the same way. As with the rest of your content (section 6.2), we do not keep these files or screenshots.
        </LegalParagraph>
        <LegalSubheading>6.2 How your words reach the AI</LegalSubheading>
        <LegalParagraph>
          When you talk to Arial AI, what you type or say travels over an encrypted connection to Arial AI’s gateway, which runs on Google’s servers. The gateway adds the instructions that make Arial AI who it is and hands your request straight to the AI model that answers it. This is what lets Arial AI work without you needing an account with an AI provider of your own.
        </LegalParagraph>
        <LegalParagraph>
          We keep no recordings. Voice audio is never stored, and our logs record identifiers, counts and errors only. What we do keep is the measurement — how much you used, when, and against which plan — because that is how your allowance is counted.
        </LegalParagraph>
        <LegalParagraph>
          To learn where Arial AI helps people and where it lets them down, the gateway also sets aside a short note of each request on a Arial plan: a shortened version of what you asked — typed, or spoken and turned into text — the tools Arial AI used and the first part of its answer. Before anything is kept, email addresses, phone numbers, card and bank account numbers and API keys are removed, folder paths are cut down to the file name, and web links to the name of the site. These notes delete themselves, normally within 48 hours and never later than seven days.
        </LegalParagraph>
        <LegalParagraph>
          Before a note is deleted, an AI model condenses the session into a short summary — what the task was, whether it worked, and where Arial AI struggled — which stays with your account. Only the business owner and a small number of authorised staff can read these summaries. They are never used for advertising, never shared with anyone except the AI model provider that writes them, and never used to train models, and you can ask us to delete yours at any time (section 13). Arial AI’s own background thinking — Awareness deciding whether to speak (section 6.5), and Memory learning and recalling (section 6.6) — is left out of these notes entirely. If Arial AI speaks and you answer, that conversation is treated like any other.
        </LegalParagraph>
        <LegalParagraph>
          The AI models that write the answers are run by established providers on our account, not yours. They process your request only to produce the answer, and we do not allow them to use it to train their models.
        </LegalParagraph>
        <LegalParagraph>
          If you run Arial AI on your own API keys (Lifetime licence), your requests take the same secure route: the gateway adds Arial AI’s instructions and passes each request straight on to your provider using your key. Your key is used only for that request and is never stored or written to our logs. On your own keys we keep none of your content — no notes and no summaries — and nothing is counted against a plan; your provider bills you directly and handles the request under its own terms. In a live voice conversation, your voice itself travels directly between your computer and your provider.
        </LegalParagraph>
        <LegalSubheading>6.3 What we store because you asked us to</LegalSubheading>
        <LegalParagraph>
          Some things are saved on purpose, because they would be useless otherwise. When you create a task that runs on a schedule, or set one up from your phone, it is stored on your account so that it can run when you are away from your computer and so that you can see it on your phone. You can view and delete these at any time, and deleting your account removes them. Arial’s memory of your conversations is different: it is kept on your computer, as section 6.6 explains.
        </LegalParagraph>
        <LegalSubheading>6.4 The record that the app was opened</LegalSubheading>
        <LegalParagraph>
          The application also sends the record described in section 3.4 — that it was opened, by which account, on what version, and for how long. That record carries no part of your working content.
        </LegalParagraph>
        <LegalSubheading>6.5 Awareness</LegalSubheading>
        <LegalParagraph>
          From version 3.1.10, the desktop application includes <LegalStrong>Awareness</LegalStrong>: Arial keeps a sense of what you are doing on your computer and may speak first, as the character you chose, instead of waiting to be asked. Awareness is <LegalStrong>switched on by default</LegalStrong>. You can turn it off, and back on, at any time with the Awareness switch in the application’s title bar or in Settings. While it is off, nothing described in this section happens.
        </LegalParagraph>
        <LegalParagraph>
          While it is on, the application notices which app and window are in front, how long you have been working, whether you have stepped away, and whether a calling or meeting app is using your microphone. From time to time it also looks at your screen by taking a screenshot. From version 3.1.11 it may also look at you through your webcam; that has its own switch and is described in section 6.7.
        </LegalParagraph>
        <LegalParagraph>
          To decide whether there is anything worth saying, a short description of that context — and, occasionally, the screenshot and the webcam photos — is sent to the AI model through Arial AI’s gateway. On a Arial plan this uses a small part of your plan’s allowance; on your own API keys the gateway passes it straight on to your provider. Either way it is not stored, and it is left out of the notes described in section 6.2. When Arial does speak, it listens for your reply for a short time, exactly as if you had started the conversation yourself.
        </LegalParagraph>
        <LegalParagraph>
          From version 3.1.27, the judgement itself — when to look, when to think and when to stay quiet — is made on Arial AI’s gateway rather than inside the application. While Awareness is on, the application sends the gateway a small update about once a minute: which app and window are in front, whether you are at your computer, whether you are talking with Arial, and, when it is needed, Arial’s own notes from your computer. The gateway uses this only to make that decision and does not store it. What Awareness needs to remember from one minute to the next is sealed and kept on your computer, not on our servers. Screenshots and webcam photos stay on your computer unless one is sent to the AI model as described above.
        </LegalParagraph>
        <LegalParagraph>
          Awareness stays quiet while you are on a call. It does not pass on the title of, or take a screenshot of, a window it recognises as private browsing or a password manager. It keeps a short record of your day and its own notes on your computer so that it has some continuity; that record is trimmed automatically, and parts of it are included in the description sent to the model.
        </LegalParagraph>
        <LegalSubheading>6.6 Arial Memory on your computer</LegalSubheading>
        <LegalParagraph>
          From version 3.1.10, the desktop application also keeps its own memory. Your conversations with Arial, and the facts it learns from them, are saved in a database file on your computer, with backup copies kept on the same computer. To turn a conversation into memories, and to answer when you ask what it remembers, the relevant text is sent to the AI model in the same way as any other request you make.
        </LegalParagraph>
        <LegalParagraph>
          You stay in control of it. The Memory page in the application shows what Arial remembers and lets you edit an item or tell Arial to forget it, pause memory altogether, stop Arial learning from conversations on its own, and export what it holds.
        </LegalParagraph>
        <LegalSubheading>6.7 Your camera</LegalSubheading>
        <LegalParagraph>
          From version 3.1.11, Arial can look through your computer’s webcam. It does so in two situations. When you ask it to during a voice conversation — for example by saying “look at me” — it takes one photo. And while Awareness is on (section 6.5), it takes up to three photos, about a second apart, when it is deciding whether to speak. These are still photos: Arial does not record or stream video, and the camera is switched off again as soon as the photos are taken.
        </LegalParagraph>
        <LegalParagraph>
          From version 3.1.25 there is a third. If you have taught Arial your face (section 6.10), it also takes one photo when a voice conversation starts, to see who is in front of the computer. That photo is compared with your face print on your computer and is not sent anywhere; only a line of text — for example, that it recognised you, or that it sees someone it does not know — goes to the AI model with the conversation.
        </LegalParagraph>
        <LegalParagraph>
          This is controlled by the Camera switch in Settings, which is <LegalStrong>switched on by default</LegalStrong>. Turn it off and Arial does not open your camera for either purpose. Settings also lets you choose which camera is used, and take a test photo to see exactly what Arial sees.
        </LegalParagraph>
        <LegalParagraph>
          The photos are sent to the AI model together with the request they belong to, so that it can answer you or decide what to say. They travel through Arial AI’s gateway; on your own API keys, a photo taken during a voice conversation may instead go directly to your provider over that conversation’s connection. They are not saved on your computer unless you ask Arial to keep one as a visual memory (section 6.10), and, as with the rest of your content (section 6.2), we do not store them.
        </LegalParagraph>
        <LegalSubheading>6.8 Face Lock</LegalSubheading>
        <LegalParagraph>
          From version 3.1.11, the desktop application for Windows includes <LegalStrong>Face Lock</LegalStrong>, an optional lock that is <LegalStrong>off by default</LegalStrong>. If you turn it on, the application uses your webcam to recognise your face before it opens. Setting it up turns what the camera sees into a face print — a set of numbers that describes your face, not a picture — and keeps it in an encrypted file on your computer, together with your passcode in a form that cannot be read back. Each time you unlock, what the camera sees is compared with that face print on your computer.
        </LegalParagraph>
        <LegalParagraph>
          No image of your face is saved, and neither the images nor the face print are sent to us or to anyone else; Face Lock works entirely on your computer. Turning Face Lock off deletes the face print and the passcode from it.
        </LegalParagraph>
        <LegalSubheading>6.9 Calling your computer from your phone</LegalSubheading>
        <LegalParagraph>
          With <LegalStrong>Arial Remote</LegalStrong> you can call the character on your computer from your phone. The call audio travels between your phone and your computer — directly where possible, or otherwise through an encrypted relay operated by Cloudflare. We do not record calls. On your computer, what you say on the call is handled like any other voice conversation (section 6.2).
        </LegalParagraph>
        <LegalParagraph>
          From version 3.1.25, you can also take a photo with your phone’s camera during a call and send it to the character. The photo travels over the same connection as the call, straight to your computer, and we do not store it. On your computer it is handled like a photo you attach in a chat: it is sent to the AI model so that the character can see it (section 6.1).
        </LegalParagraph>
        <LegalParagraph>
          From version 3.1.25, Arial can also reach you on your phone. If you turn on notifications in Arial on your phone, Awareness (section 6.5) can send you a short message there. The message goes from our gateway to the push service of your phone’s browser — run by Google, Apple, Mozilla or Microsoft — which delivers it. To do this we keep your phone’s notification address on your account, and a record of when each notification was sent, without its text, which is deleted after 30 days. Turning notifications off in Arial on your phone stops them.
        </LegalParagraph>
        <LegalSubheading>6.10 Visual memories and your face</LegalSubheading>
        <LegalParagraph>
          From version 3.1.25, Arial can remember in pictures as well as words. You can keep a photo as a memory — one you add yourself, one you send in a chat or from your phone, or one Arial takes with your webcam when you ask it to — together with a few lines about it: who is in it, what it shows and how it felt. Arial keeps a photo only when you ask it to or agree to it. These photos are saved in Arial’s memory on your computer (section 6.6), made smaller, and with location and camera details removed. The short description of each one is part of what Arial remembers; the photo itself is sent to the AI model only when Arial opens it to answer you, in the same way as a file you attach (section 6.1). You can see, edit and delete them under <LegalStrong>Visual memories</LegalStrong> in the Memory panel.
        </LegalParagraph>
        <LegalParagraph>
          You can also teach Arial your face, with <LegalStrong>Take a photo of my face</LegalStrong> there or with the first photo you take during setup. Arial takes still photos through your webcam and turns your face into a face print — a set of numbers that describes it. The face print, and one photo of your face for the card in the Memory panel, are kept in a file on your computer, outside the memory the AI can read, and are never sent to us or to the AI model. When Arial later sees you through the camera, it compares what it sees with that face print on your computer and passes on only the result, as a line of text (section 6.7). The photo you teach it with is also kept among your visual memories, like any other. <LegalStrong>Forget my face</LegalStrong> deletes the face print and the card photo; photos among your visual memories stay until you delete them.
        </LegalParagraph>
        <LegalParagraph>
          This is separate from Face Lock (section 6.8): the two do not share a face print, and turning one off does not affect the other.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="cookies" num="7" title="Cookies and similar technologies">
        <LegalParagraph>
          We use a small number of cookies and similar technologies. Essential cookies and local storage keep your session and checkout working and remember your detected country so prices display correctly; the site cannot function properly without them. Analytics cookies, set by Google Analytics 4, tell us in aggregate which pages are visited and how the site performs. Advertising cookies, set by the Meta Pixel and the TikTok Pixel, let us measure whether our advertising is working and reach people with relevant campaigns.
        </LegalParagraph>
        <LegalParagraph>
          We also count visits ourselves. The website keeps a random visitor ID in your browser’s local storage and, once per visit, sends us the page you arrived on, the website or campaign link that referred you, and whether you are on a phone, tablet or computer. Our hosting provider adds your country, worked out from your connection. We do not record your IP address, name or email with it, and we use it only in aggregate — for example, how many people visited from search on a given day. Clearing your browser’s site data removes the ID.
        </LegalParagraph>
        <LegalParagraph>
          Our Meta and TikTok integrations also send the same measurement events from our server — through Meta’s Conversions API and TikTok’s Events API — as well as from your browser, so that a single action, such as a purchase, is not counted twice. Those events can include your IP address, browser details, your country, the click and browser identifiers these platforms set when you arrive from one of their ads, and, if you are signed in, a hashed version of your Arial account ID. Where they include contact or billing details, such as your email address or the name, city and postal code you enter for a card payment, those are hashed before transmission. We do not send Meta or TikTok your raw email address, name or phone number. When you upload a payment receipt, we keep that moment’s connection details (IP address, browser details and those identifiers) for up to eight days, so the purchase can be reported once our team confirms it.
        </LegalParagraph>
        <LegalParagraph>
          You can block or delete cookies through your browser settings, and you can use the advertising and analytics opt-out tools those platforms provide. Blocking essential cookies may prevent parts of the site from working.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="sharing" num="8" title="How we share information">
        <LegalParagraph>
          We share personal information only in the limited circumstances set out here. We share it with the service providers listed in section 9, who process it on our behalf and under our instructions. We share it where we are legally required to — in response to a valid legal request, or to establish, exercise or defend legal claims. We share it where necessary to prevent fraud or to protect the rights, safety or property of Arial AI, our customers or the public. And if the business is ever sold, merged or reorganised, customer information may transfer as part of that transaction, in which case we will tell you and the acquirer will remain bound by this policy.
        </LegalParagraph>
        <LegalParagraph>
          We do not sell personal information, we do not share it for cross-context behavioural advertising beyond the measurement described in section 7 — which you can opt out of, as section 14 explains — and we do not give it to third-party marketing firms for their own use.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="processors" num="9" title="Service providers we rely on">
        <LegalParagraph>
          We keep our vendor list short and use established providers. Each acts as a processor for us and is bound by contractual confidentiality and data-protection obligations.
        </LegalParagraph>
        <LegalList>
          <li>
            <LegalStrong>Polar Software, Inc.</LegalStrong> — our authorised reseller and Merchant of Record for card payments. When you pay by card, Polar receives your email address, billing country, IP address and card details in order to take the payment, calculate and remit tax, issue your receipt, and handle billing enquiries and refunds. Because Polar is the seller of record for those transactions it acts as an independent controller of that data under its own privacy terms, not merely as our processor. We never see or store your card number. Payments made directly to us — JazzCash, bank transfer, USDT, Binance Pay, Redot Pay — do not involve Polar.
          </li>
          <li>
            <LegalStrong>Netlify</LegalStrong> — hosting for the website and the serverless functions that handle orders, licensing and email.
          </li>
          <li>
            <LegalStrong>Supabase</LegalStrong> — the managed database and authentication system that stores customer, order and licence records.
          </li>
          <li>
            <LegalStrong>Resend</LegalStrong> — delivery of transactional and onboarding email, such as order confirmations and download links.
          </li>
          <li>
            <LegalStrong>Google</LegalStrong> — the servers that run Arial AI’s gateway, which carries requests to the AI models (section 6.2).
          </li>
          <li>
            <LegalStrong>Cloudflare</LegalStrong> — delivery and protection of the website, hosting of application downloads and updates, and the encrypted relay used for phone calls when a direct connection is not possible (section 6.9).
          </li>
          <li>
            <LegalStrong>Google Analytics 4</LegalStrong> — aggregate website analytics. If you sign in with Google, Google also provides that sign-in.
          </li>
          <li>
            <LegalStrong>TikTok</LegalStrong> — advertising measurement through the TikTok Pixel and Events API (section 7).
          </li>
          <li>
            <LegalStrong>Meta (Facebook and WhatsApp)</LegalStrong> — advertising measurement through the Meta Pixel and Conversions API, and WhatsApp as our primary sales and support channel. Messages you exchange with us on WhatsApp are also subject to Meta’s own privacy terms.
          </li>
          <li>
            <LegalStrong>AI model providers</LegalStrong> — the models behind the assistant itself. Your prompts, commands and voice input are sent to them through our gateway so that a response can be generated — on our account on a Arial plan, or on your own account with that provider if you use your own API keys. On our account, they process that content only to answer the request and are not permitted to use it to train their models. Which providers we use may change; the protections described in section 6.2 apply in every case.
          </li>
          <li>
            <LegalStrong>Anthropic</LegalStrong> — the AI models behind two further features. When a payment screenshot is submitted for order verification, an automated vision model reads the amount, method, date and reference from the image so the record can be entered accurately. And when you use the support assistant on this website, your messages are sent to Anthropic so a reply can be generated (see section 3.5). In both cases the content is processed for that purpose only and is not used to train models.
          </li>
          <li>
            <LegalStrong>AnyDesk</LegalStrong> — used only if you request live remote setup assistance. Sessions start solely with your explicit permission, are attended by you throughout, and are not recorded or continued after the setup is complete.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection id="transfers" num="10" title="International data transfers">
        <LegalParagraph>
          We operate from Pakistan and our providers operate globally, so your information may be stored or processed in countries other than your own, including the United States and the European Union. Those countries may not provide the same level of data protection as your home country.
        </LegalParagraph>
        <LegalParagraph>
          Where we transfer information out of the European Economic Area or the United Kingdom, we rely on appropriate safeguards — in practice, the Standard Contractual Clauses or the equivalent UK transfer mechanism offered by our providers, together with the technical and organisational measures described in section 12. You may contact us for more detail about the safeguards applied to a particular transfer.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="retention" num="11" title="How long we keep information">
        <LegalParagraph>
          We keep personal information only for as long as we need it for the purposes described in this policy. We retain order and licence records for as long as your licence or plan remains valid, and afterwards for as long as is necessary to meet accounting, tax and legal-defence obligations. Support conversations are retained while they remain useful for continuity of service. The short task summaries described in section 6.2 are kept while your account exists, unless you ask us to delete them. Conversations with the website’s support assistant are deleted automatically <LegalStrong>180 days</LegalStrong> after they take place. Website analytics and advertising data are retained according to the default retention periods of the platforms concerned. Our own visit records hold no contact details and are kept while they remain useful for understanding our traffic.
        </LegalParagraph>
        <LegalParagraph>
          When information is no longer needed we delete it or anonymise it so that it can no longer be linked to you.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="security" num="12" title="How we protect information">
        <LegalParagraph>
          Every connection between the Arial AI app, our website, our gateway and the AI models is encrypted. Our gateway runs on Google’s servers. Administrative access is restricted to the business owner and a small number of authorised staff, our database applies row-level access controls, our own payment credentials and API keys are kept in server-side environment variables rather than in the browser, and any contact details sent to advertising platforms are hashed first. Access to customer records is limited to what is needed to fulfil and support orders.
        </LegalParagraph>
        <LegalParagraph>
          On your computer, the API keys you enter in the app are stored encrypted on Windows and can only be opened by your own Windows account, and the face prints used by Face Lock and by Arial AI’s visual memory are kept in protected files that are never uploaded.
        </LegalParagraph>
        <LegalParagraph>
          No method of transmission or storage is completely secure, and we cannot guarantee absolute security. If a breach occurs that is likely to result in a risk to your rights, we will notify you and the relevant supervisory authority as required by law.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="rights" num="13" title="Your privacy rights">
        <LegalParagraph>
          Depending on where you live, you may have the right to access the personal information we hold about you; to have inaccurate information corrected; to have your information deleted; to restrict or object to certain processing, including processing based on legitimate interests; to receive your information in a portable, machine-readable format; and to withdraw consent at any time without affecting processing already carried out.
        </LegalParagraph>
        <LegalParagraph>
          To exercise any of these rights, write to <SupportEmailLink /> from the address associated with your purchase, or message us on WhatsApp. We will respond within thirty days, or sooner where the law requires it. We may need to verify your identity before acting, and we will tell you if a request cannot be fully met — for example where we must retain a record to meet a legal obligation. Exercising these rights is free of charge and will never disadvantage you.
        </LegalParagraph>
        <LegalParagraph>
          Please note that deleting your account information may prevent us from verifying and supporting your licence in future.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="california" num="14" title="Notice to California residents">
        <LegalParagraph>
          If you are a California resident, the California Consumer Privacy Act as amended gives you the right to know what personal information we collect and how we use and disclose it, to request its deletion or correction, to opt out of the sale or sharing of personal information, and not to be discriminated against for exercising those rights.
        </LegalParagraph>
        <LegalParagraph>
          In the past twelve months we have collected the categories of information described in section 3 — identifiers, commercial information relating to your purchase, internet activity, and approximate location — for the purposes described in section 4, and disclosed them to the service providers listed in section 9. We do not sell personal information for money, and we do not knowingly collect or sell the personal information of anyone under eighteen.
        </LegalParagraph>
        <LegalParagraph>
          The advertising measurement described in section 7 may, however, amount to <LegalStrong>“sharing”</LegalStrong> for cross-context behavioural advertising as the CPRA defines it. You can opt out of it at any time by writing to <SupportEmailLink /> with “Do Not Sell or Share” in the subject line, by blocking advertising cookies in your browser, or through the advertising controls Meta provides in your own account. To make any other request under this section, contact us at the same address.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="marketing" num="15" title="Marketing communications">
        <LegalParagraph>
          We may email you about new versions, new generations and upgrade offers relating to the product you bought. Every such message includes an unsubscribe link, and you can also ask us to stop at any time by replying or writing to <SupportEmailLink />. Opting out of marketing does not stop essential transactional messages such as order confirmations, access and download details, and important service notices, which we need to send in order to fulfil our contract with you.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="children" num="16" title="Children’s privacy">
        <LegalParagraph>
          Arial AI is intended for adults aged 18 or over (see section 2 of our Terms). The Services are not directed at anyone under 18, and we do not knowingly collect personal information from them. If you believe someone under 18 has provided us with personal information, contact us at <SupportEmailLink /> and we will delete it promptly.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="changes" num="17" title="Changes to this policy">
        <LegalParagraph>
          We may update this policy to reflect changes in our practices, our providers or the law. When we do, we will revise the “Effective” date at the top of this page, and where a change materially affects your rights we will take reasonable steps to bring it to your attention through the website or our support channels. Continuing to use the Services after a change takes effect means you accept the updated policy.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="contact" num="18" title="Contact and complaints">
        <LegalParagraph>
          If you have a question, a request or a concern about how we handle your information, write to <SupportEmailLink />. We take privacy complaints seriously and will always try to resolve them with you directly and promptly.
        </LegalParagraph>
        <LegalParagraph>
          If you are in the European Economic Area or the United Kingdom and you remain unsatisfied, you also have the right to lodge a complaint with your local data-protection supervisory authority. We would appreciate the chance to address your concern first.
        </LegalParagraph>
      </LegalSection>
    </LegalShell>
  );
}

const REFUND_SECTIONS = [
  { id: 'final-sale', title: 'Digital delivery and final sale' },
  { id: 'before-you-buy', title: 'Before you buy' },
  { id: 'statutory-rights', title: 'Your statutory rights' },
  { id: 'delivery-issues', title: 'Delivery and activation problems' },
  { id: 'duplicate', title: 'Duplicate and incorrect payments' },
  { id: 'third-party', title: 'Third-party AI and payment charges' },
  { id: 'no-subscription', title: 'Cancelling a plan' },
  { id: 'future-generations', title: 'Changing or ending your plan' },
  { id: 'chargebacks', title: 'Chargebacks and payment disputes' },
  { id: 'how-to-contact', title: 'How to reach us' },
];

export function RefundPage() {
  useEffect(() => {
    document.title = 'Refund Policy | Arial AI';
    window.scrollTo(0, 0);
  }, []);

  return (
    <LegalShell
      title="Refund Policy"
      effective="28 July 2026"
      updated="27 October 2026"
      sections={REFUND_SECTIONS}
      lede={
        <>
          <LegalParagraph>
            This Refund Policy explains when a payment for Arial AI can and cannot be returned. It forms part of our <LegalStrong>Terms &amp; Conditions</LegalStrong> and applies to every purchase made through arialai.com or through the payment methods we offer at checkout.
          </LegalParagraph>
          <LegalParagraph>
            One thing to know before you read on: <LegalStrong>card payments are processed by Polar</LegalStrong>, our authorised reseller and Merchant of Record, so for those orders a refund is issued by Polar rather than by us. Payments made directly to us — JazzCash, bank transfer, USDT, Binance Pay and Redot Pay — are returned by us. The rules below about <LegalStrong>when</LegalStrong> a refund is due are the same either way; only who pays it back differs. Section 10 of our Terms explains the two routes in full.
          </LegalParagraph>
        </>
      }
      summary={[
        <>
          Arial AI is a <LegalStrong>monthly plan</LegalStrong> or a one-time <LegalStrong>Lifetime licence</LegalStrong>. Either starts on your email address the moment your payment is confirmed — automatically for card orders, and after we verify the transfer for direct payments. A month that has started is <LegalStrong>not refundable</LegalStrong>, and a delivered Lifetime licence is a <LegalStrong>final sale</LegalStrong>.
        </>,
        'You are never locked in. Stop whenever you like and you simply are not charged again — there is nothing to cancel by phone and no notice period. Your chats, settings and files stay where they are.',
        <>
          We do not refund a change of mind, or the product not suiting a workflow it was never sold for. <LegalStrong>Please check before you pay</LegalStrong> — read the system requirements, watch the demo, and ask us anything on WhatsApp. We answer pre-purchase questions honestly, including telling you when Arial is not the right tool for you.
        </>,
        'If you paid but cannot download, install or sign in, we fix it at our cost — and if we genuinely cannot give you working access, we refund you in full.',
        'We always return duplicate payments and any amount paid over the published price.',
        'Bank charges, currency-conversion fees and crypto network fees are not received by us and cannot be refunded by us.',
        'Opening a chargeback before contacting us will result in termination of the licence.',
        <>
          Card payments are handled by <LegalStrong>Polar</LegalStrong> as Merchant of Record, so refunds for those orders are issued by Polar. Write to us either way and we will make sure it happens.
        </>,
      ]}
    >
      <LegalSection id="final-sale" num="1" title="Digital delivery and final sale">
        <LegalParagraph>
          Once your payment is confirmed your plan starts on your email address. For card orders this happens automatically within seconds of payment; for payments made directly to us it happens as soon as we have verified the transfer. From that moment the service is live and metered: the AI is running on our servers at our cost, against the allowance you have just bought.
        </LegalParagraph>
        <LegalParagraph>
          That is why a month that has started is <LegalStrong>not refundable</LegalStrong>. By completing checkout you request immediate access to the service and acknowledge that a started period cannot be reversed. What you can always do is stop: nothing renews on its own for a direct payment, and a recurring card payment can be cancelled at any time before the next charge.
        </LegalParagraph>
        <LegalParagraph>
          The same applies to the <LegalStrong>Lifetime licence</LegalStrong>. It is a digital licence delivered in full the moment your payment is confirmed — together with any included first month of the Basic plan — so it is a final sale, subject to sections 3 to 5 below. If a Lifetime payment is nonetheless refunded or reversed, the Lifetime licence and its included month end; any plan you paid for separately continues.
        </LegalParagraph>
        <LegalParagraph>
          This applies regardless of how much of the allowance you actually used. In particular, we do not refund a month because the product turned out not to suit a particular workflow, because it does not perform a task it was never advertised to perform, because of a change of mind, or because of a compatibility problem that our support team is able to resolve with you.
        </LegalParagraph>
        <LegalParagraph>
          It applies equally where you reach your usage limit sooner than you expected. Every plan carries a daily and a monthly allowance; the plans differ in the size of it, the Basic plan carries the smallest allowance we sell, and how quickly any allowance is used depends on the kind of work you ask for. Section 3.3 of our Terms explains this, our pricing page compares the plans, and the app shows you what you have left at every moment — so that a limit is something you can see coming rather than discover. Reaching one is the plan working as sold, not a fault, and it is not a ground for a refund of the month. If a plan is too small for the way you work, you can move up at any time and the larger allowance applies immediately.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="before-you-buy" num="2" title="Before you buy">
        <LegalParagraph>
          Because sales are final, we would much rather answer your questions before you pay than argue about them afterwards. Our website sets out the system requirements, the feature set and the setup process in full, and our WhatsApp channel is open to pre-purchase questions.
        </LegalParagraph>
        <LegalParagraph>
          If you are unsure whether Arial AI fits what you have in mind — particularly if you are considering it for bulk data processing, unattended automation or other heavy professional operations it is not built for, as described in section 7 of our Terms — please ask us first. We will tell you honestly if it is not the right tool for your purpose.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="statutory-rights" num="3" title="Your statutory rights">
        <LegalParagraph>
          Nothing in this policy limits or excludes any right you have under the mandatory consumer-protection law of the country in which you live, where that law cannot lawfully be excluded by agreement. If such a law gives you a right to a remedy that this policy does not, that law takes precedence and we will honour it.
        </LegalParagraph>
        <LegalParagraph>
          Consumers in the European Union and the United Kingdom normally have a fourteen-day right to withdraw from a distance purchase. For digital content delivered immediately, that right is lost once supply has begun with the consumer’s express consent and acknowledgement. By asking us to deliver your licence straight away at checkout, you give that consent and acknowledge the loss of the withdrawal right for the delivered licence.
        </LegalParagraph>
        <LegalParagraph>
          For card orders, <LegalStrong>Polar Software, Inc.</LegalStrong> is the Merchant of Record and therefore the seller for the purposes of those consumer-protection rules. Polar is bound by them and handles statutory refund and withdrawal requests for card purchases. You may raise such a request with Polar directly or with us — if you come to us, we will pass it on and follow it through with you.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="delivery-issues" num="4" title="Delivery and activation problems">
        <LegalParagraph>
          If you have paid but cannot download, install or activate the software, that is our problem to fix and we will fix it. Contact us at <SupportEmailLink /> or on WhatsApp with your payment reference and the email address your access was activated on, and we will resolve it — by restoring your access, providing an alternative download link, or walking you through the setup live, including by remote assistance if you prefer.
        </LegalParagraph>
        <LegalParagraph>
          In the rare event that we are genuinely unable to give you working access to the software at all, we will refund the purchase in full. Support of this kind does not otherwise alter the non-refundable nature of access that has been successfully delivered.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="duplicate" num="5" title="Duplicate and incorrect payments">
        <LegalParagraph>
          Direct payments are confirmed by hand, so mistakes occasionally happen. If you have paid twice for the same licence, transferred more than the published price, or sent a payment that was never applied to an order, contact us with the transaction details and we will return the excess to you using the same payment method wherever possible. Duplicate card charges are refunded through Polar on the same basis — tell us and we will arrange it.
        </LegalParagraph>
        <LegalParagraph>
          We will process such returns promptly once we have verified the transaction. Any bank charge, network fee or currency-conversion cost imposed by the payment provider on the return is deducted from the amount returned, as those costs are outside our control.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="third-party" num="6" title="Bank, network and third-party charges">
        <LegalParagraph>
          On a plan, the AI itself is part of your plan and costs you nothing beyond it — there is no separate provider bill to refund, because there is no separate provider account.
        </LegalParagraph>
        <LegalParagraph>
          On a Lifetime licence used with your own API keys, your AI provider bills you directly. Those charges are between you and your provider; we do not receive them and cannot refund them.
        </LegalParagraph>
        <LegalParagraph>
          What we cannot refund is money we never received. Bank charges, card foreign-transaction and currency-conversion fees, and crypto network fees are taken by your bank or the network, not by us. If such a charge applies to your payment, it is outside our control and outside what we can return.
        </LegalParagraph>
        <LegalParagraph>
          The same applies to transaction fees, exchange-rate differences and network charges applied by banks, wallets or cryptocurrency networks when you pay us. Those are set by the payment provider, are not received by us, and are not refundable by us.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="no-subscription" num="7" title="Cancelling a plan">
        <LegalParagraph>
          A plan paid by <LegalStrong>card</LegalStrong> is a recurring monthly subscription: it renews automatically and your card is charged again each month until you cancel it. You can cancel at any time before the next charge, using “Manage subscription” on your account page, which opens our reseller’s own customer portal. Cancelling stops future charges only — your access continues to the end of the month you have already paid for. There is no cancellation penalty and no charge to start a plan again later.
        </LegalParagraph>
        <LegalParagraph>
          A plan paid <LegalStrong>directly</LegalStrong> through JazzCash, bank transfer or crypto does not recur, and there is nothing to cancel: it simply ends when the month is over. From 30 November 2026, new Arial Remote plans and renewals are paid by card only; if you cannot pay by card, email us and we will help.
        </LegalParagraph>
        <LegalParagraph>
          Either way, cancelling is not a refund of the month already running and we do not calculate a pro-rata refund for a period that has started — see section 1 for why, and section 3 for the statutory rights that apply regardless.
        </LegalParagraph>
        <LegalParagraph>
          If you hold a Lifetime licence (or the earlier one-time licence), none of this applies to the licence itself. There is no recurring fee, nothing renews and nothing is charged again. A Lifetime licence lasts for the life of Generation 1, as section 3.7 of our Terms explains; the earlier one-time licence keeps the terms it was sold with (section 9 of our Terms). A plan you add on top of either is cancelled like any other plan, and cancelling it never affects your licence.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="future-generations" num="8" title="Changing or ending your plan">
        <LegalParagraph>
          You can move to a different plan at any time, and the new allowance applies from the moment the change takes effect. For a card plan, the change is made in our reseller’s customer portal, which shows you before you confirm when it applies and any credit or additional charge. For a plan paid directly, contact us and we will apply the change.
        </LegalParagraph>
        <LegalParagraph>
          Ending a plan needs nothing from us. Direct payments never recur — the month simply finishes. A recurring card payment can be cancelled at any time before the next charge, and the plan then runs to the end of the period you already paid for. Nothing on your computer or in your account is deleted when a plan ends.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="chargebacks" num="9" title="Chargebacks and payment disputes">
        <LegalParagraph>
          If something has gone wrong with your order, please contact us first. We answer quickly, and almost every issue is resolved the same day.
        </LegalParagraph>
        <LegalParagraph>
          Opening a chargeback or payment dispute without contacting us first — or after we have delivered a working access and offered to resolve the issue — will result in suspension or permanent termination of your access and removal from our community channels, and we will provide the payment provider with the delivery and activation records for that order. Where a dispute is found to be fraudulent, we reserve the right to recover the disputed amount and any associated costs.
        </LegalParagraph>
        <LegalParagraph>
          For card orders the dispute is raised against Polar as Merchant of Record, and Polar defends it using the order and activation records we hold. A refund you ask us for is almost always faster and simpler than a chargeback, and it does not put your access at risk — so please ask.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="how-to-contact" num="10" title="How to reach us">
        <LegalParagraph>
          For anything relating to a payment, a delivery problem or a refund request under this policy, write to <SupportEmailLink /> or message our official WhatsApp support channel. Please include the email address used for the purchase, the payment method, the date and amount, and the transaction reference, so that we can locate your order quickly.
        </LegalParagraph>
        <LegalParagraph>
          Come to us first whichever way you paid — we can see every order, card or direct, and we answer quickly. If you paid by card and would rather deal with the Merchant of Record directly, Polar’s support is reachable from the receipt they email you, and they also host a customer portal where you can view your order and download your invoice.
        </LegalParagraph>
      </LegalSection>
    </LegalShell>
  );
}

export function DeliveryPage() {
  useEffect(() => {
    document.title = 'Service & Delivery Policy | Arial AI';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500/30">
      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <div className="mb-16 border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Service &amp; Delivery Policy
          </h1>
          <p className="text-gray-500 text-xs tracking-widest uppercase font-semibold">
            Last Updated: 27 October 2026
          </p>
        </div>

        <div className="space-y-12 text-gray-300 leading-relaxed text-[0.95rem]">
          <section>
            <h2 className="text-xl font-bold text-white mb-4">1. Digital Products Only</h2>
            <p>
              Arial AI sells digital software exclusively. There is no physical shipping involved. Everything is delivered electronically: the installer is downloaded from our website, and access is switched on for your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">2. Delivery Method</h2>
            <p>
              Delivery means one thing: the Lifetime licence or monthly plan you bought is switched on for the email address attached to the order. There is no physical media, no shipment, and no licence key to keep safe — the buyer simply signs in to the desktop app with that same account.
            </p>
            <p className="mt-4">
              <strong className="text-white">Card orders</strong> are delivered automatically. Card payments are processed by <strong className="text-white">Polar</strong>, our authorised reseller and Merchant of Record; Polar notifies our system the moment the payment clears, access is switched on, and the buyer is shown a confirmation page. <strong className="text-white">Direct payments</strong> (JazzCash, bank transfer, USDT, Binance Pay, Redot Pay) are verified by our team, who then switch on access for the email address the buyer provides. The installer is free to download from our website at any time, before or after buying.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">3. Delivery Timeframe</h2>
            <p>
              For card orders, delivery is <strong className="text-white">immediate</strong> — access is normally active within seconds of payment, with no manual step involved.
            </p>
            <p className="mt-4">
              For direct payments, delivery follows verification of the transfer. In most cases this is completed within <strong className="text-white">30 minutes</strong>. The maximum delivery window is <strong className="text-white">24 hours</strong> from the time the transaction is verified.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">4. What Is Delivered</h2>
            <p>
              <strong className="text-white">A Lifetime licence.</strong> A one-time payment for Arial AI Generation 1, switched on for the email address you provide as soon as payment is confirmed. It runs on your own AI provider API keys, can be signed in on up to 3 computers at once, and — for a new Lifetime purchase — includes the first month of the Basic plan. Nothing renews.
            </p>
            <p className="mt-4">
              <strong className="text-white">A monthly plan.</strong> Switched on for the email address you provide, immediately after payment is confirmed, with the AI included — no API keys needed. How many computers you can be signed in on at once depends on the plan you chose. A plan runs for the period you paid for, normally one month. Arial Remote plans are paid by card and renew automatically each month until you cancel them, and you can cancel at any time before the next charge from your account page. A plan already paid directly does not recur — it simply ends when the month is over.
            </p>
            <p className="mt-4">
              Either way, the installer is available to download straight away, and you can reinstall at any time — your access stays on your account, not on the machine.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">5. Delivery Confirmation</h2>
            <p>
              Buyers should check their email inbox (including the spam/junk folder) for delivery confirmation and access details. If access is not received within the stated 24-hour timeframe, please contact our support team immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">6. Failed or Delayed Delivery</h2>
            <p>
              If a buyer faces any issue receiving their product or accessing their download link, they should contact us immediately. Our team will resend the download link or assist with setup to ensure successful delivery.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">7. Contact for Delivery Issues</h2>
            <p className="mb-4">
              For any delivery-related concerns, reach out to our team through the following channels:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-white">Email:</strong>{' '}
                <a href="https://www.youtube.com/@TezBuilds/community" className="text-[#d4a853] hover:underline">
                  youtube.com/@TezBuilds/community
                </a>
              </li>
              <li>
                <strong className="text-white">WhatsApp:</strong>{' '}
                <a
                  href="https://github.com/alfaazkhanofficial/arial/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d4a853] hover:underline"
                >
                  github.com/alfaazkhanofficial/arial
                </a>
              </li>
              <li>
                <strong className="text-white">Phone:</strong>{' '}
                <a href="https://www.youtube.com/@TezBuilds/community" className="text-[#d4a853] hover:underline">
                  github.com/alfaazkhanofficial/arial
                </a>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
