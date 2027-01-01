export interface SafetyChecks {
  title: string;
  description: string;
  blocks: Array<{
    image: string;
    alt: string;
    heading: string;
    paragraphs: string[];
    links: Array<{ href: string; label: string }>;
  }>;
}

export const checksBySlug: Partial<Record<string, SafetyChecks>> = {
  "phishing-fake-websites": {
    "title": "Calendar phishing and fake sign-in pages",
    "description": "Check an unexpected meeting invitation, limit calendar spam and respond to a fake login page without using the sender’s links.",
    "blocks": [
      {
        "image": "/guides/check-calendar.webp",
        "alt": "An unexpected calendar invitation is checked by calling a known contact.",
        "heading": "A meeting invite says your subscription renews today",
        "paragraphs": [
          "The invitation might include a cancellation number or a link to a sign-in page. Seeing it in your calendar tells you only that an event was added. Open the subscription service yourself to check billing. For a meeting from a colleague, start a fresh conversation using your work directory.",
          "In Google Calendar on a computer, open Settings, then Event settings and “Add invitations to my calendar”. Choose the option for known senders if it suits your work. Check email for genuine invitations from new contacts. Google’s spam control applies to invitations sent through Google Calendar. For other invitations, follow your mail provider’s or workplace’s reporting process.",
          "Calendar phishing and AI-generated phishing emails can both lead to convincing copies of familiar sites. With AI-generated scam websites, a polished design tells you little about who controls the page. Viewing an event alone does not prove someone signed in. If you typed a password into a linked page, change it on the real service from a trusted device and review signed-in sessions."
        ],
        "links": [
          {
            "href": "https://support.google.com/calendar/answer/13155911?co=GENIE.Platform%3DDesktop&hl=EN",
            "label": "Google Calendar invitation and spam settings"
          },
          {
            "href": "https://consumer.ftc.gov/consumer-alerts/2021/03/spotting-scammy-emails",
            "label": "FTC advice on suspicious emails"
          },
          {
            "href": "/scam-types/sim-swap-account-takeover",
            "label": "Check unfamiliar sessions and approvals"
          },
          {
            "href": "/scam-types/online-shopping-delivery-scams",
            "label": "Verify a delivery or toll message"
          }
        ]
      }
    ]
  },
  "sim-swap-account-takeover": {
    "title": "Account takeover, MFA prompts and SIM swaps",
    "description": "Respond to an unexpected sign-in request, check active sessions and secure your account if your phone number or password is compromised.",
    "blocks": [
      {
        "image": "/guides/check-sessions.webp",
        "alt": "An unexpected phone prompt leads to a separate review of account security settings.",
        "heading": "You declined a sign-in. What should you check next?",
        "paragraphs": [
          "Suppose you get three approval prompts while eating lunch. Decline requests you did not start. A caller asking you to approve one “to cancel the others” is a warning sign of MFA phishing. Never read out a code. Open the service directly on a trusted device.",
          "A session lets a browser or app stay signed in. Some MFA bypass phishing attempts target that signed-in access. With session hijacking, someone may use an existing session without a fresh password prompt. Review device names, times and activity together. One device can have several sessions. Sign out of anything you cannot account for and change exposed or reused passwords.",
          "Check recovery addresses, phone numbers and connected apps for changes. If phone service disappeared unexpectedly, contact your carrier from another phone. Report suspicious work sign-ins to IT promptly. Where supported, set up a passkey or security key and check your backup access before you need it."
        ],
        "links": [
          {
            "href": "https://support.google.com/accounts/answer/3067630?hl=en-EN",
            "label": "Google’s guide to reviewing sessions"
          },
          {
            "href": "https://support.google.com/accounts/answer/13548313?hl=en",
            "label": "Google’s guide to setting up passkeys"
          },
          {
            "href": "/scam-types/phishing-fake-websites",
            "label": "Recognize a phishing invitation"
          }
        ]
      }
    ]
  },
  "ai-deepfake-voice-cloning": {
    "title": "Deepfake calls and celebrity investment ads",
    "description": "Check a live video request, verify an emergency call and investigate a claimed celebrity endorsement before you send money.",
    "blocks": [
      {
        "image": "/guides/check-video.webp",
        "alt": "A live video request is checked on a separate call to a number already on file.",
        "heading": "Live video deepfake scams and fake celebrity investment ads",
        "paragraphs": [
          "Imagine a manager joins a live video call and asks you to send a deposit before the meeting ends. Even a smooth picture and familiar voice cannot authorize a transfer. Poor audio or uneven lip movement can also occur on genuine calls.",
          "First, check the person. End the call and use a number you already have. If a relative claims to be in danger and cannot be reached, call someone nearby who can check on them. For a workplace request, contact the manager through your usual directory.",
          "Then check the action. For a payment, follow normal approval rules even if the caller seems genuine. For a celebrity investment ad, look for the specific endorsement on the person’s own channels. Separately check the firm through a regulator. Even a genuine endorsement does not establish that the offer is safe. Save the ad address privately and report impersonation to the platform."
        ],
        "links": [
          {
            "href": "https://syndication.finra.org/content/deepfakes-and-vishing-what-you-need-know-stay-protected",
            "label": "FINRA guidance on deepfakes and voice fraud"
          },
          {
            "href": "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes",
            "label": "FTC family emergency guidance"
          },
          {
            "href": "https://www.investor.gov/protect-your-investments/fraud/protect-your-money",
            "label": "Investor.gov investment checks"
          },
          {
            "href": "/scam-types/business-fraud-email-compromise",
            "label": "Confirm new supplier details"
          },
          {
            "href": "/blog/understanding-ai-generated-financial-advertisements",
            "label": "Check a financial advertisement"
          },
          {
            "href": "/blog/how-ai-voice-cloning-is-used-in-financial-fraud",
            "label": "Respond to a cloned voice"
          }
        ]
      }
    ]
  },
  "bank-payment-fraud": {
    "title": "Fake bank alerts and safe account scams",
    "description": "Check a credit or fraud alert in your own banking app, spot a safe account scam and explain suspicious transfers to your bank.",
    "blocks": [
      {
        "image": "/guides/check-bank.webp",
        "alt": "Compare a credit alert on a phone with the transaction history at your bank.",
        "heading": "Fake bank credit messages and requests to pay money back",
        "paragraphs": [
          "A text says a buyer paid you twice. A second message asks for the extra amount back. Ignore the balance shown in the message. Open your banking app directly and check the amount, date, status and sender. If there is no matching credit, do not send money. If a credit is visible but unexpected, ask the bank to investigate it.",
          "A fake bank security alert may turn into a call asking you to move funds to a “safe account”. Hang up. Call the number on your card. Do not approve a transfer, disclose your PIN or give a caller a verification code.",
          "If money moved, tell the bank exactly what you did. “I approved a transfer after a misleading call” and “I did not make this transfer” describe different events. Ask immediately whether a stop, dispute or recall is possible. Keep the reference number. Options depend on the payment and applicable rules."
        ],
        "links": [
          {
            "href": "https://consumer.ftc.gov/consumer-alerts/2024/06/got-call-about-fraud-activity-your-bank-account-it-could-be-scammer",
            "label": "FTC warning about fake bank calls"
          },
          {
            "href": "/scam-types/social-media-marketplace-scams",
            "label": "Check a payment before shipping"
          }
        ]
      }
    ]
  },
  "business-fraud-email-compromise": {
    "title": "Supplier payment changes and email fraud",
    "description": "Verify changed payment instructions with a known supplier contact, separate approval from data entry and respond to a misdirected transfer.",
    "blocks": [
      {
        "image": "/guides/check-supplier.webp",
        "alt": "A change request in an invoice email is verified using the supplier number on file.",
        "heading": "How to verify changed payment instructions",
        "paragraphs": [
          "An invoice arrives in a familiar email thread. The amount is right, but a note asks you to use a different account. A spoofed sender name or a compromised mailbox can make a reply appear reassuring. Pause the payment and leave the saved payee unchanged.",
          "Call an authorized contact using the number recorded before the request. Ask “Did you request a change for invoice 417? Who authorized it, and when should it take effect?” Confirm the destination through the agreed secure process. Never use the new phone number or attachment as the only check.",
          "Have a second reviewer compare the confirmation with the proposed payee before releasing funds. If the payment went out, contact the bank immediately about recall options, notify the supplier through a trusted channel and preserve the original email with its headers."
        ],
        "links": [
          {
            "href": "https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise",
            "label": "FBI business email compromise guidance"
          },
          {
            "href": "https://www.ic3.gov/CrimeInfo/BEC",
            "label": "FBI IC3 business payment fraud reporting"
          },
          {
            "href": "/scam-types/ai-deepfake-voice-cloning",
            "label": "Verify a live video request"
          },
          {
            "href": "/blog/digital-forensics-services-complete-guide",
            "label": "Preserve an original invoice email"
          }
        ]
      }
    ]
  },
  "social-media-marketplace-scams": {
    "title": "Payment app scams and fake marketplace profiles",
    "description": "Verify a payment before shipping, handle unexpected refund messages and check whether a marketplace profile belongs to someone you know.",
    "blocks": [
      {
        "image": "/guides/check-payment.webp",
        "alt": "A payment notice is compared with the seller’s own account activity before goods change hands.",
        "heading": "How to recognize a fake payment confirmation",
        "paragraphs": [
          "A buyer says a courier is waiting and sends a payment confirmation. Open the service from your own device. For a PayPal sale, look in your account for the transaction. For Zelle, check with your bank or credit union. For Cash App, check your activity in the app. Match the amount, recipient and status to the sale. A fake PayPal payment confirmation can look like a receipt even if the buyer sent nothing.",
          "If a payment is missing, pending or unclear, hold the item and ask the provider through its own support channel. Check the service’s rules for the type of sale. Never pay a stranger to upgrade an account or unlock a payment.",
          "If someone claims they paid twice, do not send a separate refund transfer. Ask the provider to review the original transaction. Save the messages, report suspicious activity and contact your bank if a linked account is affected. Explain whether you approved the transfer yourself.",
          "If the buyer appears to be a friend, call them separately. A copied profile or a hijacked account can have familiar photos and a long history. Report a fake profile through the platform."
        ],
        "links": [
          {
            "href": "https://consumer.ftc.gov/consumer-alerts/2022/07/selling-stuff-online-heres-how-avoid-scam",
            "label": "FTC guidance for online sellers"
          },
          {
            "href": "https://www.paypal.com/us/cshelp/article/how-do-i-spot-a-fake-fraudulent-or-phishing-paypal-email-or-website-help164",
            "label": "PayPal email checks"
          },
          {
            "href": "https://www.zelle.com/digital-payment-education",
            "label": "Zelle payment education"
          },
          {
            "href": "https://cash.app/learn/protect-your-money/what-to-do-if-you-get-scammed-and-how-to-get-your-money-back",
            "label": "Cash App reporting steps"
          },
          {
            "href": "/scam-types/bank-payment-fraud",
            "label": "Check a bank credit message"
          }
        ]
      }
    ]
  },
  "online-shopping-delivery-scams": {
    "title": "Fake delivery texts, toll scams and online stores",
    "description": "Verify a delivery or toll text, report suspicious messages and check an unfamiliar store or holiday giveaway before you pay.",
    "blocks": [
      {
        "image": "/guides/check-toll.webp",
        "alt": "A toll payment message leads to an independent search of the official toll account.",
        "heading": "What to do if you receive a fake toll text",
        "paragraphs": [
          "An unpaid toll text arrives the day after a road trip. Check the route and date in your toll account or contact the authority using its published number. An amount small enough to pay without thinking can still lead to a page asking for card details.",
          "For a delivery notice, open the original order and use its tracking number. During a holiday rush, compare the carrier and delivery date for that specific package. Avoid links, phone numbers and address forms in an unexpected text.",
          "If you entered card details, call your issuer using a known number. Save any evidence you need privately. In the US, use the phone’s junk reporting feature or forward the text to 7726 (SPAM) if your carrier supports it. You can also report it to the FTC."
        ],
        "links": [
          {
            "href": "https://consumer.ftc.gov/consumer-alerts/2024/05/text-about-overdue-toll-charges-probably-scam",
            "label": "FTC toll text guidance"
          },
          {
            "href": "https://consumer.ftc.gov/consumer-alerts/2025/04/think-text-message-usps-it-could-be-scam",
            "label": "FTC delivery text guidance"
          },
          {
            "href": "https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages",
            "label": "How to report a phishing text"
          },
          {
            "href": "https://reportfraud.ftc.gov/",
            "label": "Report fraud to the US FTC"
          },
          {
            "href": "/scam-types/phishing-fake-websites",
            "label": "Check a suspicious sign-in page"
          }
        ]
      },
      {
        "image": "/guides/check-shopping.webp",
        "alt": "A discounted shopping cart is compared with the seller’s full purchase and return terms.",
        "heading": "Holiday shopping scams and fake holiday giveaways",
        "paragraphs": [
          "For Black Friday and Cyber Monday sales, compare the same model and condition at another retailer. Add shipping, taxes and return charges. A cheaper listing can cost more if you have to ship a return overseas. Look for independent reviews, a working contact method and a clear return address. HTTPS alone cannot tell you whether a store will deliver.",
          "Save the listing, promised arrival date, confirmation and receipt. If a Christmas giveaway demands a fee to collect your prize, stop. Check the organizer’s own site without using the message. If goods fail to arrive, contact the merchant and payment provider through verified channels."
        ],
        "links": [
          {
            "href": "https://consumer.ftc.gov/articles/online-shopping",
            "label": "FTC online shopping checklist"
          },
          {
            "href": "https://consumer.ftc.gov/consumer-alerts/2025/06/dont-pay-prize-scam",
            "label": "FTC prize scam warning"
          },
          {
            "href": "/scam-types/social-media-marketplace-scams",
            "label": "Check a marketplace payment"
          }
        ]
      }
    ]
  },
  "government-prize-inheritance": {
    "title": "Government scams, student loans and fake tax refunds",
    "description": "Verify US loan and tax messages through official portals and recognize government impersonation, inheritance and prize scams.",
    "blocks": [
      {
        "image": "/guides/check-notice.webp",
        "alt": "A loan or tax notice is verified through a separate official account.",
        "heading": "Student loan scams and fake tax refund messages",
        "paragraphs": [
          "A message says you have until midnight to pay a processing fee for student loan forgiveness. Open StudentAid.gov yourself. Check your federal loan information and contact the listed servicer about the claimed deadline. Do not share your Federal Student Aid login or pay a caller to submit a promised cancellation.",
          "A text says your tax refund is waiting for new bank details. Check the IRS refund tracker directly. A genuine refund being due does not authenticate the message. If the tracker does not show the status you expect, use the IRS website to find help instead of replying.",
          "If you supplied a password, change it on the real service and review recovery details. If you paid, contact the payment provider promptly. Save the original offer privately. These checks are for US federal accounts. Other jurisdictions have different portals."
        ],
        "links": [
          {
            "href": "https://studentaid.gov/articles/scams/",
            "label": "Federal Student Aid scam guidance"
          },
          {
            "href": "https://studentaid.gov/",
            "label": "Open StudentAid.gov"
          },
          {
            "href": "https://www.irs.gov/newsroom/beware-of-scammers-posing-as-the-irs",
            "label": "IRS impersonation warnings"
          },
          {
            "href": "https://www.irs.gov/refunds",
            "label": "Check your IRS refund"
          },
          {
            "href": "/scam-types/sim-swap-account-takeover",
            "label": "Review account sessions"
          }
        ]
      }
    ]
  },
  "charity-rental-travel-prize-scams": {
    "title": "Rental and vacation scams, charity and prize checks",
    "description": "Check vacation bookings and rental deposits, recognize fake charity appeals and spot prize offers that demand an upfront payment.",
    "blocks": [
      {
        "image": "/guides/check-booking.webp",
        "alt": "A rental listing is checked against the property address and independent booking records.",
        "heading": "Vacation booking scams when two hosts list the same home",
        "paragraphs": [
          "Search the street address separately. Compare the host, dates and price across listings. Two agents might legitimately manage one property, but matching photographs alone cannot establish that either can take your deposit.",
          "Contact the property manager through a number you find independently. Ask whether the named host can accept payment for your dates. If a host requests payment outside the booking platform, check the platform’s rules and ask its support team which protections would still apply. Pause if you cannot confirm the booking.",
          "Keep the cancellation deadline, total cost, deposit terms and receipt. If a host later demands a second deposit to “restore” the reservation, check the original booking directly and contact the platform or payment provider before sending anything else."
        ],
        "links": [
          {
            "href": "https://consumer.ftc.gov/articles/rental-listing-scams",
            "label": "FTC rental listing checks"
          },
          {
            "href": "https://consumer.ftc.gov/articles/avoid-scams-when-you-travel",
            "label": "FTC travel scam guidance"
          },
          {
            "href": "/scam-types/bank-payment-fraud",
            "label": "Check a payment request"
          }
        ]
      }
    ]
  }
};
