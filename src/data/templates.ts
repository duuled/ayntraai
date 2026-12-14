/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TemplateCategory =
  | 'Follow-up Texts'
  | 'DMs'
  | 'Reel Hooks'
  | 'Captions'
  | 'Closing Scripts'
  | 'Agent Instructions'
  | 'Cold Outreach'
  | 'Objection Handling'
  | 'Booking Reminders'
  | 'Review Requests'
  | 'Content Ideas';

export interface CopyTemplate {
  id: string;
  category: TemplateCategory;
  text: string;
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'Follow-up Texts',
  'DMs',
  'Reel Hooks',
  'Captions',
  'Closing Scripts',
  'Agent Instructions',
  'Cold Outreach',
  'Objection Handling',
  'Booking Reminders',
  'Review Requests',
  'Content Ideas',
];

export const COPY_TEMPLATES: CopyTemplate[] = [
  // 1. Follow-up Texts (10)
  {
    id: 'ft-1',
    category: 'Follow-up Texts',
    text: 'Hey [Name], sorry we missed your call earlier. Are you still looking to book an appointment this week?',
  },
  {
    id: 'ft-2',
    category: 'Follow-up Texts',
    text: 'Hey [Name], just checking back in on your quote from Tuesday. Did you have any questions I can answer by text?',
  },
  {
    id: 'ft-3',
    category: 'Follow-up Texts',
    text: 'Hi [Name], we had a spot open up tomorrow at 2:30 PM. Want me to hold it for you?',
  },
  {
    id: 'ft-4',
    category: 'Follow-up Texts',
    text: 'Hey [Name], is this still on your radar for this month, or should I close out your file for now?',
  },
  {
    id: 'ft-5',
    category: 'Follow-up Texts',
    text: 'Quick check-in [Name] — do mornings or afternoons usually work better for you?',
  },
  {
    id: 'ft-6',
    category: 'Follow-up Texts',
    text: 'Hey [Name], I sent over those details earlier. Let me know if you want to hop on a 5-minute call.',
  },
  {
    id: 'ft-7',
    category: 'Follow-up Texts',
    text: 'Hi [Name], just bumping this so it does not get buried. Still want to get that scheduled?',
  },
  {
    id: 'ft-8',
    category: 'Follow-up Texts',
    text: 'Hey [Name], thanks for reaching out last week. We have two openings left on Thursday if you want one.',
  },
  {
    id: 'ft-9',
    category: 'Follow-up Texts',
    text: 'Hi [Name], I tried calling a minute ago. Texting here in case you are tied up — how can I help today?',
  },
  {
    id: 'ft-10',
    category: 'Follow-up Texts',
    text: 'Hey [Name], no rush at all. Just reply with a day that works and I will send the calendar link.',
  },

  // 2. DMs (10)
  {
    id: 'dm-1',
    category: 'DMs',
    text: 'Appreciate you commenting CHECKLIST — here is the free $0 stack link so you can build your first agent today: [Link]',
  },
  {
    id: 'dm-2',
    category: 'DMs',
    text: 'Hey! Saw your comment. What kind of business or project are you building an agent for?',
  },
  {
    id: 'dm-3',
    category: 'DMs',
    text: 'Thanks for tapping in. Here is the direct link to the free tools directory + templates (no signup): [Link]',
  },
  {
    id: 'dm-4',
    category: 'DMs',
    text: 'Want to test the missed-call agent live? Reply with your business type and I will send you a real demo number to call.',
  },
  {
    id: 'dm-5',
    category: 'DMs',
    text: 'Hey [Name], saw your page and love what you are building. Quick question — do you miss calls when you are with clients?',
  },
  {
    id: 'dm-6',
    category: 'DMs',
    text: 'Here is the exact tool from the video: [Tool Name]. It is free to run locally with zero monthly subscription.',
  },
  {
    id: 'dm-7',
    category: 'DMs',
    text: 'Glad that helped! If you get stuck setting up LM Studio or Ollama, send a screenshot here and I will point you in the right direction.',
  },
  {
    id: 'dm-8',
    category: 'DMs',
    text: 'Hey [Name], are you currently using anything to text back missed callers automatically?',
  },
  {
    id: 'dm-9',
    category: 'DMs',
    text: 'Just sent you the link. Start with step 1 on the checklist before touching any paid tools.',
  },
  {
    id: 'dm-10',
    category: 'DMs',
    text: 'If you want me to set up the missed-call agent for your front desk, try the free demo number first so you can hear it yourself.',
  },

  // 3. Reel Hooks (10)
  {
    id: 'rh-1',
    category: 'Reel Hooks',
    text: 'Stop paying $200 a month for AI tools when these 5 open-source ones are completely free.',
  },
  {
    id: 'rh-2',
    category: 'Reel Hooks',
    text: 'This is the $0 stack I use to build AI agents on my laptop with no subscription.',
  },
  {
    id: 'rh-3',
    category: 'Reel Hooks',
    text: 'Every missed phone call at a local business is a customer calling the next shop on Google.',
  },
  {
    id: 'rh-4',
    category: 'Reel Hooks',
    text: 'Three terminal tools that replaced half my daily software stack.',
  },
  {
    id: 'rh-5',
    category: 'Reel Hooks',
    text: 'If you want to run private AI models with zero internet connection, watch these 15 seconds.',
  },
  {
    id: 'rh-6',
    category: 'Reel Hooks',
    text: 'I put 100 free AI tools and 110 templates on one page with zero signup wall.',
  },
  {
    id: 'rh-7',
    category: 'Reel Hooks',
    text: 'Here is what happens when you call an AI receptionist that actually knows how to book.',
  },
  {
    id: 'rh-8',
    category: 'Reel Hooks',
    text: 'Do not buy another AI course before you try these three free tools first.',
  },
  {
    id: 'rh-9',
    category: 'Reel Hooks',
    text: 'How a med spa stops losing after-hours bookings for less than a cup of coffee a day.',
  },
  {
    id: 'rh-10',
    category: 'Reel Hooks',
    text: 'Watch me build an entire automated workflow from scratch without writing a single line of code.',
  },

  // 4. Captions (10)
  {
    id: 'cp-1',
    category: 'Captions',
    text: '100 free AI tools + 110 copy-paste templates. No email wall, no signup. Link in bio or comment CHECKLIST and I will send it.',
  },
  {
    id: 'cp-2',
    category: 'Captions',
    text: 'You do not need five subscriptions to start building agents. Save this list and try one tool tonight.',
  },
  {
    id: 'cp-3',
    category: 'Captions',
    text: 'Comment DEMO if you run a med spa or local business and want to call a real test number before paying anything.',
  },
  {
    id: 'cp-4',
    category: 'Captions',
    text: 'Built this directory so anyone starting from zero has real, working tools in one place.',
  },
  {
    id: 'cp-5',
    category: 'Captions',
    text: 'Local models on LM Studio + automation on n8n = full control with zero monthly bill.',
  },
  {
    id: 'cp-6',
    category: 'Captions',
    text: 'Comment CHECKLIST and I will DM you the exact $0 starter setup.',
  },
  {
    id: 'cp-7',
    category: 'Captions',
    text: 'Bookmark this for the next time someone tells you AI is too expensive to learn.',
  },
  {
    id: 'cp-8',
    category: 'Captions',
    text: 'New song "new dream" is up on SoundCloud now. Link in bio if you are going through something.',
  },
  {
    id: 'cp-9',
    category: 'Captions',
    text: 'Episode 104 is live on YouTube. Which clip was the wildest?',
  },
  {
    id: 'cp-10',
    category: 'Captions',
    text: 'Everything I build, write, and use is free to browse on Ayntra. Tap the bio link.',
  },

  // 5. Closing Scripts (10)
  {
    id: 'cs-1',
    category: 'Closing Scripts',
    text: 'You do not have to decide right now. Call the demo number first, test it like a real customer, and see if you want it on your line.',
  },
  {
    id: 'cs-2',
    category: 'Closing Scripts',
    text: 'If the demo books appointments cleanly, setup is $250 one-time and you only pay your own call minutes — usually around $10 a month.',
  },
  {
    id: 'cs-3',
    category: 'Closing Scripts',
    text: 'Which day works better for a quick 10-minute walkthrough — Tuesday afternoon or Thursday morning?',
  },
  {
    id: 'cs-4',
    category: 'Closing Scripts',
    text: 'Let us get you on the calendar now so I can configure your hours, services, and booking link before Friday.',
  },
  {
    id: 'cs-5',
    category: 'Closing Scripts',
    text: 'Would you rather start with just after-hours missed calls, or have it back up your front desk all day?',
  },
  {
    id: 'cs-6',
    category: 'Closing Scripts',
    text: 'I can build your test line in 48 hours. Send over your service menu and booking link whenever you are ready.',
  },
  {
    id: 'cs-7',
    category: 'Closing Scripts',
    text: 'There is no retainer and no contract. If it saves even one missed booking a month, it pays for itself.',
  },
  {
    id: 'cs-8',
    category: 'Closing Scripts',
    text: 'I will text you the calendar link right now — pick any 15-minute slot and we will get it live.',
  },
  {
    id: 'cs-9',
    category: 'Closing Scripts',
    text: 'Want me to forward missed calls on your main line first so your current front desk flow stays untouched?',
  },
  {
    id: 'cs-10',
    category: 'Closing Scripts',
    text: 'Sounds good — I am locking in [Day] at [Time]. Text me here if anything shifts before then.',
  },

  // 6. Agent Instructions (10)
  {
    id: 'ai-1',
    category: 'Agent Instructions',
    text: 'You are the front desk assistant for [Business Name]. Answer warmly in under 2 sentences per turn, verify what service the caller wants, and book them into an open slot.',
  },
  {
    id: 'ai-2',
    category: 'Agent Instructions',
    text: 'Never invent prices, medical advice, or availability. If a question is outside the FAQ document, offer to have the clinic coordinator call them back.',
  },
  {
    id: 'ai-3',
    category: 'Agent Instructions',
    text: 'Collect three things before ending the call: caller first name, callback phone number, and preferred day or time window.',
  },
  {
    id: 'ai-4',
    category: 'Agent Instructions',
    text: 'Speak naturally like a real receptionist. Keep sentences short, avoid robotic lists, and confirm dates and times out loud.',
  },
  {
    id: 'ai-5',
    category: 'Agent Instructions',
    text: 'If the caller says they want a human or sounds frustrated, apologize briefly and transfer or log an urgent callback immediately.',
  },
  {
    id: 'ai-6',
    category: 'Agent Instructions',
    text: 'When a caller asks about pricing, quote only the exact starting range from the service sheet and offer a free consultation to confirm.',
  },
  {
    id: 'ai-7',
    category: 'Agent Instructions',
    text: 'After confirming a booking, send an SMS summary with the business address, appointment time, and rescheduling link.',
  },
  {
    id: 'ai-8',
    category: 'Agent Instructions',
    text: 'If a prospect says "take me off your list" or "do not call", thank them politely, end the call, and mark DNC=true.',
  },
  {
    id: 'ai-9',
    category: 'Agent Instructions',
    text: 'Summarize every completed call in JSON with caller_name, phone, intent, appointment_time, and summary.',
  },
  {
    id: 'ai-10',
    category: 'Agent Instructions',
    text: 'Stay strictly within business hours [9 AM - 6 PM] when offering live slots unless the caller requests an urgent callback.',
  },

  // 7. Cold Outreach (10)
  {
    id: 'co-1',
    category: 'Cold Outreach',
    text: 'Hey [Name], I called your med spa earlier and got voicemail — I built a quick demo AI receptionist that answers missed calls and books appointments. Want to test it on a real phone number for free?',
  },
  {
    id: 'co-2',
    category: 'Cold Outreach',
    text: 'Hi [Name], quick question: what happens right now when a new client calls your front desk while everyone is with a patient?',
  },
  {
    id: 'co-3',
    category: 'Cold Outreach',
    text: 'Hey [Name], I build missed-call booking agents for local clinics. Zero monthly software retainer — just $250 once after you test the live demo. Open to hearing a sample?',
  },
  {
    id: 'co-4',
    category: 'Cold Outreach',
    text: 'Hi [Name], saw great reviews for [Business Name]. Are you currently handling after-hours calls with voicemail or an answering service?',
  },
  {
    id: 'co-5',
    category: 'Cold Outreach',
    text: 'Hey [Name], I set up a sample phone line trained on your services so you can call it yourself. Want the number?',
  },
  {
    id: 'co-6',
    category: 'Cold Outreach',
    text: 'Hi [Name], most clinics lose their best bookings between 5 PM and 9 AM. I can wire up a backup front desk in 48 hours if you want to try a demo first.',
  },
  {
    id: 'co-7',
    category: 'Cold Outreach',
    text: 'Hey [Name], not selling a long contract — just offering a free live number test so you can hear how an AI receptionist handles your booking flow.',
  },
  {
    id: 'co-8',
    category: 'Cold Outreach',
    text: 'Hi [Name], do you get many DMs or calls asking basic pricing and hours questions? I can show you how to automate those in 5 minutes.',
  },
  {
    id: 'co-9',
    category: 'Cold Outreach',
    text: 'Hey [Name], I work with local service businesses around LA. Happy to build a demo line for [Business Name] with zero obligation.',
  },
  {
    id: 'co-10',
    category: 'Cold Outreach',
    text: 'Hi [Name], if I sent you a working test number for [Business Name] tonight, would you have 60 seconds tomorrow to call it?',
  },

  // 8. Objection Handling (10)
  {
    id: 'oh-1',
    category: 'Objection Handling',
    text: 'Totally fair — most automated phone trees are awful. That is why I let you call a real demo number first before you pay a dollar.',
  },
  {
    id: 'oh-2',
    category: 'Objection Handling',
    text: 'We do not replace your front desk. It only picks up when your team is busy with a client, on the other line, or closed for the night.',
  },
  {
    id: 'oh-3',
    category: 'Objection Handling',
    text: 'No monthly software subscription to me — it is a $250 one-time setup, and you only pay your own call minutes directly, around $10 a month.',
  },
  {
    id: 'oh-4',
    category: 'Objection Handling',
    text: 'If a caller asks something medical or complicated, the agent never guesses — it logs their number and routes it straight to your staff.',
  },
  {
    id: 'oh-5',
    category: 'Objection Handling',
    text: 'You do not have to learn any code or new software. It texts or puts appointments directly onto the calendar you already use.',
  },
  {
    id: 'oh-6',
    category: 'Objection Handling',
    text: 'Even if you already have voicemail, most new callers hang up on voicemail and call the next clinic on Google.',
  },
  {
    id: 'oh-7',
    category: 'Objection Handling',
    text: 'Want me to reach back out next month, or would you like the demo number saved in your texts for when you have a free minute?',
  },
  {
    id: 'oh-8',
    category: 'Objection Handling',
    text: 'Setup takes me a couple of days using your existing website and booking link — you do not need to write a script.',
  },
  {
    id: 'oh-9',
    category: 'Objection Handling',
    text: 'Totally get being busy right now. Call the test line whenever you are driving — it takes 30 seconds.',
  },
  {
    id: 'oh-10',
    category: 'Objection Handling',
    text: 'You stay in full control of your phone number and minutes account, so nothing is locked into my system.',
  },

  // 9. Booking Reminders (10)
  {
    id: 'br-1',
    category: 'Booking Reminders',
    text: 'Hi [Name], reminder for your appointment tomorrow at [Time] with [Business Name]. Reply C to confirm or R if you need to reschedule.',
  },
  {
    id: 'br-2',
    category: 'Booking Reminders',
    text: 'Hey [Name], looking forward to seeing you in 2 hours at [Address]. Text here if you are running a few minutes late.',
  },
  {
    id: 'br-3',
    category: 'Booking Reminders',
    text: 'Hi [Name], you are booked for [Day] at [Time]. Let us know if anything changes so we can open the slot for another client.',
  },
  {
    id: 'br-4',
    category: 'Booking Reminders',
    text: 'Quick confirmation from [Business Name]: your [Service] visit is set for [Date] at [Time]. Parking is available [Location].',
  },
  {
    id: 'br-5',
    category: 'Booking Reminders',
    text: 'Hey [Name], we noticed you had to cancel earlier this week. Want to grab an open slot this coming [Day]?',
  },
  {
    id: 'br-6',
    category: 'Booking Reminders',
    text: 'Hi [Name], 24-hour reminder: please arrive 10 minutes early for your [Service] appointment tomorrow at [Time].',
  },
  {
    id: 'br-7',
    category: 'Booking Reminders',
    text: 'Hey [Name], your consultation call is confirmed for [Day] at [Time]. Here is your link: [Link]',
  },
  {
    id: 'br-8',
    category: 'Booking Reminders',
    text: 'Hi [Name], just making sure [Time] today still works for you. Reply YES to confirm!',
  },
  {
    id: 'br-9',
    category: 'Booking Reminders',
    text: 'Hey [Name], sorry we missed you today! Reply with a day next week and we will rebook your spot.',
  },
  {
    id: 'br-10',
    category: 'Booking Reminders',
    text: 'Thank you for booking with [Business Name]! Your intake form takes 60 seconds here: [Link]',
  },

  // 10. Review Requests (10)
  {
    id: 'rr-1',
    category: 'Review Requests',
    text: 'Hey [Name], thanks for visiting [Business Name] today! If you had a great experience, a quick Google review helps us a ton: [Link]',
  },
  {
    id: 'rr-2',
    category: 'Review Requests',
    text: 'Hi [Name], how did everything go with your [Service] today? If everything was 5 stars, would you drop a quick review here? [Link]',
  },
  {
    id: 'rr-3',
    category: 'Review Requests',
    text: 'Hey [Name], thank you for trusting us today. It takes 20 seconds to leave a rating on Google and means a lot to our team: [Link]',
  },
  {
    id: 'rr-4',
    category: 'Review Requests',
    text: 'Hi [Name], hope you are loving your results! Feel free to reply here with any feedback — or share a quick Google review here: [Link]',
  },
  {
    id: 'rr-5',
    category: 'Review Requests',
    text: 'Thanks for coming in [Name]! Before you forget, here is the direct link to leave us a quick review: [Link]',
  },
  {
    id: 'rr-6',
    category: 'Review Requests',
    text: 'Hey [Name], local word of mouth keeps small businesses alive. If we took good care of you today, mind leaving a quick review? [Link]',
  },
  {
    id: 'rr-7',
    category: 'Review Requests',
    text: 'Hi [Name], just checking in after your visit — did everything meet your expectations? (Reply 1-10 or leave a review here: [Link])',
  },
  {
    id: 'rr-8',
    category: 'Review Requests',
    text: 'Hey [Name], [Staff Name] loved working with you today! If you want to give them a shoutout on Google, here is the link: [Link]',
  },
  {
    id: 'rr-9',
    category: 'Review Requests',
    text: 'Quick favor [Name] — one sentence on Google helps new clients find us. Here is the one-tap link: [Link]',
  },
  {
    id: 'rr-10',
    category: 'Review Requests',
    text: 'Thank you again for coming by [Business Name], [Name]! Leave a quick review anytime here: [Link]',
  },

  // 11. Content Ideas (10)
  {
    id: 'ci-1',
    category: 'Content Ideas',
    text: 'Screen-record LM Studio running a private model offline on your laptop with Wi-Fi turned off.',
  },
  {
    id: 'ci-2',
    category: 'Content Ideas',
    text: 'Show 3 free open-source replacements for expensive monthly AI subscriptions in 30 seconds.',
  },
  {
    id: 'ci-3',
    category: 'Content Ideas',
    text: 'Call your own missed-call AI agent on speakerphone and show it booking a real calendar slot.',
  },
  {
    id: 'ci-4',
    category: 'Content Ideas',
    text: 'Walk through one workflow in n8n from trigger to automated SMS reply.',
  },
  {
    id: 'ci-5',
    category: 'Content Ideas',
    text: 'Compare a 2023 prompt vs. a clean 2026 agent instruction template side by side.',
  },
  {
    id: 'ci-6',
    category: 'Content Ideas',
    text: 'Show Hermes Agent or OpenClaw executing a real multi-step task in the terminal.',
  },
  {
    id: 'ci-7',
    category: 'Content Ideas',
    text: 'Break down why med spas lose bookings after 5 PM and how an automated front desk fixes it.',
  },
  {
    id: 'ci-8',
    category: 'Content Ideas',
    text: 'Behind-the-scenes clip making your new track "new dream" plus a snippet of the hook.',
  },
  {
    id: 'ci-9',
    category: 'Content Ideas',
    text: 'Post your wildest GTA 6 escape or NPC moment of the week with a cliffhanger ending.',
  },
  {
    id: 'ci-10',
    category: 'Content Ideas',
    text: 'Film a 15-second walkthrough scrolling through the 100 free tools on Ayntra with "Comment CHECKLIST".',
  },
];
