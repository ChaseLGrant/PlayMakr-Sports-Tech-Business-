/** Audience landing pages: /for/[slug]. Each has its own hook and offer. */

export type Audience = {
  slug: string;
  nav: string;
  orgType: string; // matches organizationTypes value, used to prefill /apply
  eyebrow: string;
  hook: string;
  hookAccent: string;
  sub: string;
  offerName: string;
  offerLine: string;
  leaks: { title: string; body: string }[];
  stack: string[];
  bonus: string;
  metaDescription: string;
  core?: boolean; // one of the four core audiences that lead nav, hero, tiles and footer
  short?: string; // short label for the top nav
  tagline?: string; // one line for the homepage picker tile
  highlights?: string[]; // 3 short examples for the homepage picker tile
  builds?: { title: string; body: string }[]; // "What we build for you": specific systems we build
};

export const audiences: Audience[] = [
  {
    slug: "facilities",
    nav: "Facilities & Complexes",
    core: true,
    short: "Facilities",
    tagline: "Courts, fields, cages and training space booked, billed and full.",
    highlights: ["Online booking with automatic payments", "Membership billing with failed-payment recovery", "Reminders that cut no-shows"],
    builds: [
      { title: "Online court, cage and field booking with automatic payments", body: "Customers see open times, book and pay from their phone at any hour. No phone tag and no chasing deposits." },
      { title: "Membership and package billing with failed-payment recovery", body: "Memberships and lesson packs bill on schedule. Declined cards are retried and followed up automatically." },
      { title: "Lesson and rental scheduling with reminders", body: "Automatic text and email reminders before every session, with a one-tap reschedule link, to cut no-shows." },
      { title: "Open-slot auto-offers", body: "When a booking cancels or an hour sits empty, it is offered to your waitlist and past renters automatically." },
      { title: "Lead capture with instant follow-up", body: "Every inquiry from your website, social pages and forms gets a text and email reply within minutes and lands in one list." },
      { title: "Owner revenue dashboard", body: "Bookings, memberships, utilization and revenue by space, day and hour on one screen." },
    ],
    orgType: "single_facility",
    eyebrow: "For facilities & sports complexes",
    hook: "Your Empty Courts and Fields",
    hookAccent: "Cost You Money Every Night.",
    sub: "An unbooked hour earns nothing and can never be sold again. Most facilities have teams who would take it, but nobody offered it in time.",
    offerName: "Free Empty-Hours Revenue Report",
    offerLine: "We'll estimate what your unbooked hours cost you last quarter, and how to fill them automatically.",
    leaks: [
      { title: "Unsold prime time", body: "Cancellations and gaps go unfilled because offering them takes a staff member's afternoon." },
      { title: "Rental inquiries that stall", body: "Teams ask about availability and wait days for a quote." },
      { title: "No view of utilization", body: "Without clear numbers, pricing and scheduling decisions are guesses." },
    ],
    stack: [
      "Utilization review by space, day and hour",
      "Open-slot auto-offer workflow to waitlisted teams",
      "Rental inquiry to booking speed audit",
      "Dynamic pricing and off-peak package ideas",
      "A prioritized plan to raise utilization",
    ],
    bonus: "Founding partners get their open-slot auto-offer system built custom and free for the first month.",
    metaDescription: "Free Empty-Hours Revenue Report for sports facilities and complexes. Fill unbooked courts, fields and cages automatically.",
  },
  {
    slug: "clubs",
    nav: "Club & Travel Teams",
    core: true,
    short: "Club & Travel",
    tagline: "Tryouts, dues, travel and parents, handled without the director doing it all.",
    highlights: ["Tryout registration and team placement", "Payment plans with automatic dues reminders", "One-tap schedule updates to parents"],
    builds: [
      { title: "Tryout registration and team placement", body: "Online tryout sign-up, check-in and evaluations, then team offers and roster spots sent to families in a few clicks." },
      { title: "Installment payment plans with automatic dues reminders", body: "Families pick a plan, cards are charged on schedule, and late balances get reminders and follow-up without you chasing." },
      { title: "Tournament and travel schedules with one-tap parent updates", body: "Every team's events, hotels and changes in one place, pushed to parents by text and email in one tap." },
      { title: "Uniform, gear and fee orders", body: "Sizes, orders and payments collected online for every player, ready to send to your vendor." },
      { title: "Roster and coach communication hub", body: "Rosters, contacts and messages for every team and coach in one place, instead of a dozen group chats." },
      { title: "Sponsor tracking", body: "Sponsor packages, payments, logo deliverables and renewal dates tracked, with reminders before each one is due." },
    ],
    orgType: "youth_club",
    eyebrow: "For club & travel teams",
    hook: "Win the Tryout Families",
    hookAccent: "Your Competitors Are Losing.",
    sub: "Tryout season decides your year. The club and travel programs that follow up fastest and keep families informed sign the players, and keep them next season.",
    offerName: "Free Tryout-to-Roster Report",
    offerLine: "We'll show you where families fall out between tryout interest and a signed roster spot, and how to keep them.",
    leaks: [
      { title: "Tryout interest that cools", body: "Families sign up for info, then hear nothing until it's too late and they've committed elsewhere." },
      { title: "Re-enrollment drop-off", body: "Players leave between seasons without anyone asking why or making an offer to stay." },
      { title: "Directors stuck in admin", body: "Rosters, uniforms, payments, tournament travel and schedules eat the hours that should go to coaching and sales." },
    ],
    stack: [
      "Tryout funnel review from first inquiry to signed player",
      "Re-enrollment and retention plan",
      "Payment plan and collections review",
      "Director admin time and software overlap audit",
      "A prioritized plan for your next tryout season",
    ],
    bonus: "Founding partners get their tryout follow-up sequence built custom and free for the first month.",
    metaDescription: "Free Tryout-to-Roster Report for club teams, travel teams and academies. Sign more tryout families and keep them next season.",
  },
  {
    slug: "universities",
    nav: "College Athletics",
    core: true,
    short: "College",
    tagline: "New revenue for your department without adding staff.",
    highlights: ["Camp and clinic registration and payments", "Donor, alumni and NIL-collective giving pages", "Recruit inquiry intake and follow-up"],
    builds: [
      { title: "Camp and clinic registration and payments", body: "Branded sign-up and checkout for every coach's camps and clinics, with early-bird offers and returning-camper reminders, so camps become a steady revenue line for programs." },
      { title: "Recruit inquiry intake and follow-up", body: "Prospect questionnaires feed one list by sport and position, with automatic replies and staff reminders so no recruit goes unanswered." },
      { title: "Alumni, donor and NIL-collective outreach with giving pages", body: "Giving pages for each team or cause, plus targeted follow-up to alumni and donors at the right moments." },
      { title: "Team travel and schedule logistics", body: "Itineraries, rooming lists, meal money and schedule changes organized per trip and shared with staff and athletes." },
      { title: "Ticket and event sales", body: "Ticketing, season packages and event sales connected to fan follow-up, so one-time buyers come back." },
      { title: "Department revenue dashboard", body: "Camp, ticket and giving revenue in one view for leadership, by sport and by season." },
    ],
    orgType: "university",
    eyebrow: "For college athletics",
    hook: "New Revenue for Your Athletic Department,",
    hookAccent: "Without Adding Staff.",
    sub: "Camps, clinics, ticketing, sponsorships and donors all bring in money, and all of them run on overworked staff and disconnected tools.",
    offerName: "Free Athletics Revenue Opportunity Review",
    offerLine: "We'll map where your department is leaving camp, ticketing and donor revenue on the table, and what it takes to capture it.",
    leaks: [
      { title: "Camp and clinic revenue", body: "Coach-run camps live on separate sign-up pages with no follow-up, no early-bird offers and no data on who came back." },
      { title: "Fan and donor follow-up", body: "Ticket buyers and alumni get generic blasts instead of the right ask at the right time." },
      { title: "Staff buried in admin", body: "Coordinators spend hours on spreadsheets, forms and reconciliations that software can handle." },
    ],
    stack: [
      "Camp and clinic revenue review across programs",
      "Fan, ticketing and donor follow-up assessment",
      "Admin workflow and software overlap review",
      "Integration options with your current platforms",
      "A prioritized revenue roadmap for leadership",
    ],
    bonus: "Founding partners get one camp or clinic registration system rebuilt custom and free for the first month.",
    metaDescription: "Free Athletics Revenue Opportunity Review for universities and college athletic departments. Grow camp, ticketing and donor revenue.",
  },
  {
    slug: "high-school",
    nav: "High School Athletics",
    core: true,
    short: "High School",
    tagline: "Less paperwork for the AD office, more money for your programs.",
    highlights: ["Clearance and physicals tracking with reminders", "Fees and booster payments in one place", "Schedule changes pushed to parents"],
    builds: [
      { title: "Clearance, physicals and waiver tracking with automatic reminders", body: "See who is cleared on every team at a glance. Families get automatic reminders until each form is in." },
      { title: "Participation fees and booster payments in one place", body: "One link per sport for fees, booster dues and donations, with balances tracked and reminders sent automatically." },
      { title: "Ticketing and concessions reconciliation", body: "Gate, online ticket and concession sales tallied per event, so the numbers match the deposit." },
      { title: "Game, bus and facility schedule changes pushed to parents", body: "Change it once and parents, athletes and coaches get the update by text and email." },
      { title: "Booster club fundraising pages", body: "Online fundraising pages for teams and booster campaigns, with progress tracked and donors thanked automatically." },
      { title: "Coach admin automation", body: "Rosters, eligibility lists, team forms and parent emails prepared automatically, so coaches get hours back." },
    ],
    orgType: "high-school",
    eyebrow: "For high school athletic directors & programs",
    hook: "Less Paperwork for Your AD Office,",
    hookAccent: "More Money for Your Programs.",
    sub: "Clearance forms, fee collection, booster payments, schedules and parent emails run on a patchwork of tools and spreadsheets. Every gap costs your staff hours and your programs money.",
    offerName: "Free Athletic Office Time & Money Report",
    offerLine: "We'll show you where your athletic office loses hours to paperwork and money to uncollected fees, and the custom fixes that plug those leaks inside the systems you already use.",
    leaks: [
      { title: "Registration and clearance paperwork", body: "Physicals, waivers and eligibility forms get chased one athlete at a time, so kids sit out practice and coaches wait on the office." },
      { title: "Fees, booster payments and gate money that slip", body: "Participation fees, booster and fundraising payments, ticketing and concessions come in through different links, checks and cash boxes, so unpaid balances go unchased and nothing reconciles." },
      { title: "Scheduling, parent emails and coach busywork", body: "Game, facility and bus changes live in email chains and group texts. Parents miss updates, the office answers the same questions all week, and coaches lose hours to admin instead of athletes." },
    ],
    stack: [
      "Registration and athletic clearance workflow review",
      "Fee collection and booster/fundraising payment leak estimate",
      "Game, facility and transportation scheduling audit",
      "Parent communication, ticketing and concessions review",
      "Coach admin time audit and a prioritized fix plan that works with your current systems",
    ],
    bonus: "Founding partners get one fix built custom and free for the first month, such as automatic clearance and fee reminders that plug into the tools your school already uses.",
    metaDescription: "Free Athletic Office Time & Money Report for high school athletic directors. Cut clearance paperwork, collect fees and booster payments, and simplify scheduling and parent communication.",
  },
  {
    slug: "leagues",
    nav: "Leagues & Associations",
    orgType: "league",
    eyebrow: "For leagues & associations",
    hook: "Fill Every Division",
    hookAccent: "Before Registration Closes.",
    sub: "Half-finished signups, late fees nobody chases and parents who never hear back are quietly costing your league players and money every season.",
    offerName: "Free League Revenue Leak Report",
    offerLine: "We'll show you exactly how many registrations and dollars your league lost last season, and the three fixes that win them back.",
    leaks: [
      { title: "Abandoned registrations", body: "Families start signing up, get distracted and never finish. Without an automatic nudge, those players just disappear." },
      { title: "Unpaid balances", body: "Volunteers chase payments by hand, so late fees slip and outstanding balances roll into next season." },
      { title: "Returning families who don't return", body: "Nobody reminds last year's players to come back before a rival league opens registration." },
    ],
    stack: [
      "Registration funnel review: where families drop off and why",
      "Unpaid balance and late-fee recovery estimate",
      "Returning-player reactivation plan for next season",
      "Software audit: what you can cut or connect",
      "A prioritized 90-day action plan",
    ],
    bonus: "Founding partners get their abandoned-registration recovery flow built custom and free for the first month.",
    metaDescription: "Free League Revenue Leak Report for youth and adult sports leagues. Find lost registrations and unpaid balances, and get them back.",
  },
  {
    slug: "camps",
    nav: "Camps",
    orgType: "camp_clinic",
    eyebrow: "For sports camps",
    hook: "Sell Out Summer Camp",
    hookAccent: "Before School Lets Out.",
    sub: "Every camp loses families to slow replies, clunky checkout and no follow-up. The camps that sell out first aren't better. They just never let a lead go cold.",
    offerName: "Free Camp Sell-Out Plan",
    offerLine: "We'll pinpoint how many campers you lost last summer, and hand you the plan to fill every session faster this year.",
    leaks: [
      { title: "Checkout drop-off", body: "Parents start registering on their phone and quit halfway. Those spots stay empty unless someone follows up fast." },
      { title: "Last summer's families", body: "Your easiest campers are the ones you already had. Most camps never send them an early-bird offer." },
      { title: "Waitlists that go nowhere", body: "When a spot opens, nobody gets offered it in time, so the session runs short." },
    ],
    stack: [
      "Registration and checkout teardown with fixes",
      "Early-bird and returning-camper campaign plan",
      "Waitlist auto-fill workflow design",
      "Pricing and add-on opportunities (extended day, gear, multi-week)",
      "A prioritized plan to sell out sooner",
    ],
    bonus: "Founding partners get their returning-camper early-bird campaign built custom and free for the first month.",
    metaDescription: "Free Camp Sell-Out Plan for sports camps. Recover lost registrations, re-book last summer's families and fill every session faster.",
  },
  {
    slug: "clinics",
    nav: "Clinics & Private Training",
    orgType: "camp_clinic",
    eyebrow: "For clinics & private training",
    hook: "Every Unanswered Inquiry",
    hookAccent: "Is a Lesson You Didn't Sell.",
    sub: "Parents message three trainers and book whoever answers first. If you reply hours later, you've already lost them.",
    offerName: "Free Booked-Calendar Blueprint",
    offerLine: "We'll show you how many sessions slipped through your inbox last month, and how to answer every inquiry in under a minute.",
    leaks: [
      { title: "Slow replies", body: "Inquiries sit in DMs, texts and email while you're on the field coaching. By the time you answer, they've booked elsewhere." },
      { title: "Open coach hours", body: "Unbooked time slots earn nothing, and you can't sell yesterday's hour." },
      { title: "One-and-done clients", body: "Athletes take a session or two and drift away without a package or a reminder to come back." },
    ],
    stack: [
      "Inquiry response audit across text, DMs, email and forms",
      "Instant-reply and booking workflow design",
      "Open-hours fill plan with automatic offers",
      "Package and membership pricing ideas",
      "A prioritized plan to fill your calendar",
    ],
    bonus: "Founding partners get their instant-reply booking assistant built custom and free for the first month.",
    metaDescription: "Free Booked-Calendar Blueprint for sports clinics and private trainers. Answer every inquiry fast and fill open coach hours.",
  },
  {
    slug: "tournaments",
    nav: "Tournaments & Showcases",
    orgType: "tournament",
    eyebrow: "For tournaments & showcases",
    hook: "Fill Your Brackets",
    hookAccent: "Weeks Earlier.",
    sub: "Teams that played last year are your easiest sale, but most events wait for them to remember. Early entries mean early cash and less stress.",
    offerName: "Free Bracket Fill Plan",
    offerLine: "We'll show you how many past teams didn't come back, and the outreach that fills your next event sooner.",
    leaks: [
      { title: "Past teams who don't return", body: "Last year's coaches never got a personal invite or an early-entry deal." },
      { title: "Entry checkout friction", body: "Coaches start an entry, hit a confusing form and put it off." },
      { title: "Event-week chaos", body: "Check-in, payments, schedules and changes all run through different tools and group texts." },
    ],
    stack: [
      "Past-team return rate and win-back plan",
      "Entry and payment checkout review",
      "Early-entry pricing and deadline strategy",
      "Event-week operations and communication audit",
      "A prioritized plan to fill your next event",
    ],
    bonus: "Founding partners get their past-team win-back campaign built custom and free for the first month.",
    metaDescription: "Free Bracket Fill Plan for sports tournaments and showcases. Bring back past teams and fill brackets weeks earlier.",
  },
];

export const coreAudiences = audiences.filter((a) => a.core);
export const secondaryAudiences = audiences.filter((a) => !a.core);

export const getAudience = (slug: string) => audiences.find((a) => a.slug === slug);
