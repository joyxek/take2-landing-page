// Every piece of copy on take2.social.
// The text below is the default. Each entry can be overridden from the "Site Copy"
// table in Notion (matched by Key). An empty Text cell in Notion falls back to the default.

export type CopyEntry = { section: string; label: string; text: string; link?: string };

const LUMA = "https://luma.com/take2";

export const COPY_DEFAULTS: Record<string, CopyEntry> = {
  // Navigation
  "nav.events": { section: "Navigation", label: "Menu: Events", text: "Events" },
  "nav.philosophy": { section: "Navigation", label: "Menu: Philosophy", text: "Philosophy" },
  "nav.matchmaking": { section: "Navigation", label: "Menu: Matchmaking", text: "Matchmaking" },
  "nav.how": { section: "Navigation", label: "Menu: How it works", text: "How it works" },
  "nav.join": { section: "Navigation", label: "Menu: Join the list", text: "Join the list", link: LUMA },

  // Hero
  "hero.title": { section: "Hero", label: "Headline", text: "Dating experiences you don't want to miss." },
  "hero.text": { section: "Hero", label: "Subheadline", text: "Curated in-person events for NYC singles who still believe in the meet-cute. No swiping, and no pressure to get the first impression right." },
  "hero.button": { section: "Hero", label: "Main button", text: "Find an Event", link: LUMA },
  "hero.link": { section: "Hero", label: "Link under button", text: "Join the list for first access", link: LUMA },

  // Philosophy
  "phil.eyebrow": { section: "Philosophy", label: "Small label", text: "The Take2 philosophy" },
  "phil.title": { section: "Philosophy", label: "Headline", text: "Love deserves a second take." },
  "phil.p1": { section: "Philosophy", label: "Paragraph 1", text: "Modern dating expects you to get everything right from the start. We judge the first impression, the follow-up text and everything in between. We think that's backwards." },
  "phil.p2": { section: "Philosophy", label: "Paragraph 2", text: "So we design every experience around the second meeting. That's where the nerves settle, people loosen up and real chemistry has room to happen." },
  "phil.button": { section: "Philosophy", label: "Button", text: "Find an event", link: LUMA },
  "ring.1": { section: "Philosophy", label: "Photo circle label 1", text: "Show up as yourself" },
  "ring.2": { section: "Philosophy", label: "Photo circle label 2", text: "A 50:50 room" },
  "ring.3": { section: "Philosophy", label: "Photo circle label 3", text: "Phones away" },
  "ring.4": { section: "Philosophy", label: "Photo circle label 4", text: "Meet once, meet again" },
  "ring.5": { section: "Philosophy", label: "Photo circle label 5", text: "We make the match" },

  // What we design for
  "beliefs.eyebrow": { section: "What we design for", label: "Small label", text: "What we design for" },
  "beliefs.title": { section: "What we design for", label: "Headline", text: "Less performing. More meeting." },
  "beliefs.1.title": { section: "What we design for", label: "Point 1 title", text: "Showing up as yourself" },
  "beliefs.1.text": { section: "What we design for", label: "Point 1 text", text: "No performing, no judging, no pressure." },
  "beliefs.2.title": { section: "What we design for", label: "Point 2 title", text: "Meeting people in real life" },
  "beliefs.2.text": { section: "What we design for", label: "Point 2 text", text: "Getting to know someone the way it used to happen, in a room full of people." },
  "beliefs.3.title": { section: "What we design for", label: "Point 3 title", text: "Giving it a second chance" },
  "beliefs.3.text": { section: "What we design for", label: "Point 3 text", text: "The spark doesn't always show up the first time." },

  // Events
  "events.eyebrow": { section: "Events", label: "Small label", text: "Upcoming events" },
  "events.title": { section: "Events", label: "Headline", text: "This season at Take2" },
  "events.subscribe": { section: "Events", label: "Subscribe link (next to ticket note)", text: "Subscribe to the calendar", link: LUMA },
  "events.empty": { section: "Events", label: "Message when no upcoming events", text: "New dates are coming soon." },
  "events.tag.next": { section: "Events", label: "Tag on featured event", text: "Next up" },
  "events.tag.onsale": { section: "Events", label: "Tag: On sale", text: "On sale" },
  "events.tag.soldout": { section: "Events", label: "Tag: Sold out (also used on past events)", text: "Sold out" },
  "events.tag.comingsoon": { section: "Events", label: "Tag: Coming soon (no release date)", text: "Coming soon" },
  "events.tag.ticketsout": { section: "Events", label: "Tag: Coming soon with release date. {date} becomes e.g. Nov 5", text: "Tickets out {date}" },
  "events.btn.onsale": { section: "Events", label: "Featured button: On sale", text: "Get tickets" },
  "events.btn.soldout": { section: "Events", label: "Featured button: Sold out", text: "Join the waitlist" },
  "events.btn.comingsoon": { section: "Events", label: "Featured button: Coming soon", text: "Get early access" },
  "events.btn.waitlistfull": { section: "Events", label: "Featured message: Waitlist full", text: "Sold out. The waitlist is full." },
  "events.card.onsale": { section: "Events", label: "Card link: On sale", text: "On sale · Get tickets" },
  "events.card.soldout": { section: "Events", label: "Card link: Sold out", text: "Sold out · Join the waitlist" },
  "events.card.waitlistfull": { section: "Events", label: "Card text: Waitlist full", text: "Sold out · Waitlist full" },
  "events.card.ticketsout": { section: "Events", label: "Card link: Coming soon with release date. {date} becomes e.g. Nov 5", text: "Tickets out {date} · Get notified" },
  "events.card.comingsoon": { section: "Events", label: "Card link: Coming soon (no release date)", text: "Coming soon · Get notified" },

  // How it works
  "how.eyebrow": { section: "How it works", label: "Small label", text: "How it works" },
  "how.title": { section: "How it works", label: "Headline", text: "We handle the awkward parts." },
  "how.1.title": { section: "How it works", label: "Step 1 title", text: "A curated room." },
  "how.1.text": { section: "How it works", label: "Step 1 text", text: "Every event is balanced 50:50. We believe in the power of the ratio." },
  "how.2.title": { section: "How it works", label: "Step 2 title", text: "Show up and mingle." },
  "how.2.text": { section: "How it works", label: "Step 2 text", text: "Some nights are speed dating, some have curated activities, and some are free-flowing mixers. We handle the icebreakers and the awkward parts." },
  "how.3.title": { section: "How it works", label: "Step 3 title", text: "Phones away." },
  "how.3.text": { section: "How it works", label: "Step 3 text", text: "We ask guests not to swap numbers or socials during the event, so the night stays about meeting people, not locking down a second date." },
  "how.4.title": { section: "How it works", label: "Step 4 title", text: "We make the match." },
  "how.4.text": { section: "How it works", label: "Step 4 text", text: "If the interest is mutual, we'll connect you after the event. We'll even handle the asking out." },

  // Gallery
  "gallery.eyebrow": { section: "Gallery", label: "Small label", text: "From our last event" },
  "gallery.title": { section: "Gallery", label: "Headline", text: "Real people, real rooms, real meet-cutes." },
  "gallery.link": { section: "Gallery", label: "Link", text: "See you at the next one", link: LUMA },

  // Signup
  "signup.title": { section: "Signup", label: "Headline", text: "Be the first to know." },
  "signup.text": { section: "Signup", label: "Text", text: "Our events sell out. Follow Take2 on Luma for early access to tickets and new event drops." },
  "signup.button": { section: "Signup", label: "Button", text: "Find us on Luma", link: LUMA },

  // Matchmaking page
  "match.eyebrow": { section: "Matchmaking", label: "Small label", text: "Launching January 2027" },
  "match.title": { section: "Matchmaking", label: "Headline", text: "Love, introduced." },
  "match.text": { section: "Matchmaking", label: "Subheadline", text: "New York's most thoughtful matchmaking. Hand-picked for chemistry, never by an algorithm." },
  "match.button": { section: "Matchmaking", label: "Main button", text: "Apply now", link: "#tiers" },


  "match.tiers.eyebrow": { section: "Matchmaking", label: "Tiers: small label", text: "Membership" },
  "match.tiers.title": { section: "Matchmaking", label: "Tiers: headline", text: "Three ways to be matched." },
  "match.tiers.note": { section: "Matchmaking", label: "Tiers: note under headline", text: "" },
  "match.tier.1.name": { section: "Matchmaking", label: "Tier 1: name", text: "Classic" },
  "match.tier.1.price": { section: "Matchmaking", label: "Tier 1: price", text: "$100" },
  "match.tier.1.tagline": { section: "Matchmaking", label: "Tier 1: one-line summary", text: "Hand-picked matches, sent straight to you." },
  "match.tier.1.deposit": { section: "Matchmaking", label: "Tier 1: deposit line", text: "No deposit. Pay the $100 in full when you apply." },
  "match.tier.1.f1": { section: "Matchmaking", label: "Tier 1: feature 1", text: "2 hand-selected matches per month, your first within 2 weeks" },
  "match.tier.1.f2": { section: "Matchmaking", label: "Tier 1: feature 2", text: "Introduced over text, then off to your own conversation" },
  "match.tier.1.f3": { section: "Matchmaking", label: "Tier 1: feature 3", text: "A short note on why we picked them" },
  "match.tier.1.f4": { section: "Matchmaking", label: "Tier 1: feature 4", text: "" },
  "match.tier.1.button": { section: "Matchmaking", label: "Tier 1: button", text: "Apply for Classic", link: "#apply-1" },
  "match.tier.2.name": { section: "Matchmaking", label: "Tier 2: name", text: "Concierge" },
  "match.tier.2.price": { section: "Matchmaking", label: "Tier 2: price", text: "$400" },
  "match.tier.2.tagline": { section: "Matchmaking", label: "Tier 2: one-line summary", text: "For busy people who'd rather skip the logistics." },
  "match.tier.2.deposit": { section: "Matchmaking", label: "Tier 2: deposit line", text: "$100 deposit, counted toward your first month. Includes a 15-minute intro call." },
  "match.tier.2.includes": { section: "Matchmaking", label: "Tier 2: lead-in above the features (blank to hide)", text: "Everything in Classic, plus" },
  "match.tier.2.f1": { section: "Matchmaking", label: "Tier 2: feature 1", text: "Up to 3 hand-selected matches per month" },
  "match.tier.2.f2": { section: "Matchmaking", label: "Tier 2: feature 2", text: "Reservations, calendar invites and date logistics handled for you" },
  "match.tier.2.f3": { section: "Matchmaking", label: "Tier 2: feature 3", text: "Feedback after every date, from both sides" },
  "match.tier.2.f4": { section: "Matchmaking", label: "Tier 2: feature 4", text: "" },
  "match.tier.2.button": { section: "Matchmaking", label: "Tier 2: button", text: "Apply for Concierge", link: "#apply-2" },
  "match.tier.3.name": { section: "Matchmaking", label: "Tier 3: name", text: "Diamond" },
  "match.tier.3.price": { section: "Matchmaking", label: "Tier 3: price", text: "$1,500" },
  "match.tier.3.priceNote": { section: "Matchmaking", label: "Tier 3: note under price", text: "Founding member pricing" },
  "match.tier.3.tagline": { section: "Matchmaking", label: "Tier 3: one-line summary", text: "Bespoke matchmaking in a private members' club." },
  "match.tier.3.deposit": { section: "Matchmaking", label: "Tier 3: deposit line", text: "$250 deposit, counted toward your first month. By application only, so we can make sure it's the right fit." },
  "match.tier.3.includes": { section: "Matchmaking", label: "Tier 3: lead-in above the features (blank to hide)", text: "Everything in Classic and Concierge, plus" },
  "match.tier.3.f1": { section: "Matchmaking", label: "Tier 3: feature 1", text: "Starts with a one-on-one with your matchmaker to really get to know you and your type" },
  "match.tier.3.f2": { section: "Matchmaking", label: "Tier 3: feature 2", text: "A wider, personal search built entirely around you" },
  "match.tier.3.f3": { section: "Matchmaking", label: "Tier 3: feature 3", text: "A monthly Diamond dinner for twelve: cocktail hour, then an intimate chef’s table, seated beside your match" },
  "match.tier.3.f4": { section: "Matchmaking", label: "Tier 3: feature 4", text: "" },
  "match.tier.3.badge": { section: "Matchmaking", label: "Tier 3: small tag", text: "12 members only" },
  "match.tier.3.button": { section: "Matchmaking", label: "Tier 3: button", text: "Apply for Diamond", link: "#apply-3" },


  "match.faq.eyebrow": { section: "Matchmaking", label: "FAQ: small label", text: "Good to know" },
  "match.faq.title": { section: "Matchmaking", label: "FAQ: headline", text: "Questions, answered." },
  "match.faq.1.q": { section: "Matchmaking", label: "FAQ 1 question", text: "How is this different from a dating app?" },
  "match.faq.1.a": { section: "Matchmaking", label: "FAQ 1 answer", text: "We actually meet you. Not an algorithm, a real conversation about who you are and what you're looking for. Then every introduction is hand-picked by a person who knows you both, not by a swipe." },
  "match.faq.2.q": { section: "Matchmaking", label: "FAQ 2 question", text: "How do I join?" },
  "match.faq.2.a": { section: "Matchmaking", label: "FAQ 2 answer", text: "Choose your membership below, fill in a few details and complete your payment. Classic and Concierge start right away. Diamond is by application only: we review every Diamond application personally and only accept people we think we can match well." },
  "match.faq.10.q": { section: "Matchmaking", label: "FAQ 10 question (shown after FAQ 2)", text: "When will I get my first match?" },
  "match.faq.10.a": { section: "Matchmaking", label: "FAQ 10 answer", text: "Classic and Concierge members get their first matches within 2 weeks of joining. Diamond starts with your one-on-one, and the timing depends on your search: we'd rather take a little longer and get it right." },
  "match.faq.11.q": { section: "Matchmaking", label: "FAQ 11 question (shown after FAQ 10)", text: "How do introductions work?" },
  "match.faq.11.a": { section: "Matchmaking", label: "FAQ 11 answer", text: "Over text. We start a small group chat to introduce you, then the two of you break off into your own conversation. By joining, you're open to sharing your number with the people we match you with." },
  "match.faq.3.q": { section: "Matchmaking", label: "FAQ 3 question", text: "Is there a deposit?" },
  "match.faq.3.a": { section: "Matchmaking", label: "FAQ 3 answer", text: "Not for Classic: you pay the $100 for your first month when you apply. Concierge takes a $100 deposit, which includes a 15-minute intro call. Diamond takes a $250 deposit and is by application only: we\'ll review it to make sure it\'s the right fit, then start with a one-on-one with your matchmaker. Either deposit counts toward your first month. Payments are non-refundable. If we don\'t accept a Diamond application, the deposit covers the time we spend reviewing your profile and your one-on-one." },
  "match.faq.4.q": { section: "Matchmaking", label: "FAQ 4 question", text: "How long do I sign up for?" },
  "match.faq.4.a": { section: "Matchmaking", label: "FAQ 4 answer", text: "Your first month is a trial, month to month. After that, memberships move to a 3-month commitment." },
  "match.faq.5.q": { section: "Matchmaking", label: "FAQ 5 question", text: "Who will I be matched with?" },
  "match.faq.5.a": { section: "Matchmaking", label: "FAQ 5 answer", text: "Thoughtful, intentional New York singles we've gotten to know and vetted ourselves. For Diamond members, the search goes further: wider, more personal, and built entirely around you." },
  "match.faq.6.q": { section: "Matchmaking", label: "FAQ 6 question", text: "What if a date is close, but not quite?" },
  "match.faq.6.a": { section: "Matchmaking", label: "FAQ 6 answer", text: "Tell us how it went. If there was something there, we'll help you decide whether it deserves a second take." },
  "match.faq.7.q": { section: "Matchmaking", label: "FAQ 7 question", text: "What is the Diamond dinner?" },
  "match.faq.7.a": { section: "Matchmaking", label: "FAQ 7 answer", text: "Once a month, twelve Diamond members, six men and six women, gather for an evening that opens with a cocktail hour and moves into an intimate, chef-prepared dinner. Your match will be seated beside you. We just won't tell you which side, so let a little mystery do its work. We only seat you when we've found the right match, so some months you may sit one out. Your membership covers the experience as a whole, not individual dinners. The first is in February, close to Valentine's Day." },
  "match.faq.8.q": { section: "Matchmaking", label: "FAQ 8 question", text: "Can Classic or Concierge members come to a Diamond dinner?" },
  "match.faq.8.a": { section: "Matchmaking", label: "FAQ 8 answer", text: "Yes, when the fit is right. If we think you'd be a great match for one of our Diamond members, we'll invite you to join the table. A seat at the dinner is $250." },
  "match.faq.9.q": { section: "Matchmaking", label: "FAQ 9 question", text: "What happens when I meet someone?" },
  "match.faq.9.a": { section: "Matchmaking", label: "FAQ 9 answer", text: "That's the goal. Let us know, and you can pause or cancel your membership while you see where it goes. We hope you'll stay part of the Take2 community: send your single friends our way, and join us at future events." },

  "match.apply.eyebrow": { section: "Matchmaking", label: "Apply: small label", text: "Apply" },
  "match.apply.title": { section: "Matchmaking", label: "Apply: headline", text: "Let's find your person." },
  "match.apply.text": { section: "Matchmaking", label: "Apply: text (Classic and Concierge)", text: "A few details and you're in. We'll be in touch within a few days to get started." },
  "match.apply.text.review": { section: "Matchmaking", label: "Apply: text (Diamond, reviewed)", text: "Every Diamond application is reviewed personally. We'll be in touch within a few days." },
  "match.apply.note.3": { section: "Matchmaking", label: "Apply: line under the Submit button (link is the email)", text: "Questions? hello@take2.social", link: "mailto:hello@take2.social" },
  "match.pay.1": { section: "Matchmaking", label: "Payment: Classic (paste the Stripe Payment Link in Link)", text: "$100 first month", link: "" },
  "match.pay.2": { section: "Matchmaking", label: "Payment: Concierge deposit (paste the Stripe Payment Link in Link)", text: "$100 deposit", link: "" },
  "match.pay.3": { section: "Matchmaking", label: "Payment: Diamond deposit (paste the Stripe Payment Link in Link)", text: "$250 deposit", link: "" },
  "match.apply.consent": { section: "Matchmaking", label: "Apply: text message consent", text: "I agree to receive texts from Take2 about matchmaking, including introductions to my matches. Frequency varies; msg & data rates may apply. Reply HELP for help, STOP to opt out." },

  // Footer
  "footer.tagline": { section: "Footer", label: "Tagline", text: "Curated dating experiences in New York City" },
  "footer.instagram": { section: "Footer", label: "Instagram link", text: "Instagram", link: "http://instagram.com/take2.social" },
  "footer.contact": { section: "Footer", label: "Contact link", text: "Contact us", link: "mailto:hello@take2.social" },
  "footer.luma": { section: "Footer", label: "Luma link", text: "Luma", link: LUMA },

  // Search and sharing
  "seo.title": { section: "Search and sharing", label: "Browser tab and Google title", text: "Take2 | Curated dating experiences in NYC" },
  "seo.description": { section: "Search and sharing", label: "Google description", text: "Curated in-person dating events for NYC singles who still believe in the meet-cute. No swiping, and no pressure to get the first impression right." },
  "seo.share": { section: "Search and sharing", label: "Description when shared on social/texts", text: "Dating experiences you don't want to miss." },
};

export type CopyKey = keyof typeof COPY_DEFAULTS;
