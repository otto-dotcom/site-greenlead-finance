// Curated, heavily-recognized business books only. Rotates deterministically
// by day-of-year, so the same book always airs on the same calendar day.
// Extend this list any time — order doesn't matter, rotation just wraps.
export const BOOKS = [
  {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    hook: "The book that reframed how millions think about assets, liabilities, and financial education. Kiyosaki's core lesson: it's not how much you make, it's how much you keep — and put to work.",
    concepts: [
      { title: "Assets vs. liabilities", blurb: "An asset puts money in your pocket; a liability takes it out." },
      { title: "Make money work for you", blurb: "Stop trading time for money — build income streams that work without you." },
      { title: "Financial literacy over high income", blurb: "A high salary means nothing without the literacy to keep and grow it." },
      { title: "Mind your own business", blurb: "Build assets on the side, even while working for someone else." },
    ],
  },
  {
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    hook: "One of the best-selling personal development books of all time. Hill studied hundreds of self-made millionaires to distill the mindset behind sustained success.",
    concepts: [
      { title: "Definiteness of purpose", blurb: "A clear, specific goal is the starting point of all achievement." },
      { title: "The power of desire", blurb: "Burning desire, not talent, is the true engine of success." },
      { title: "Mastermind groups", blurb: "No one succeeds alone — surround yourself with minds that sharpen yours." },
      { title: "Persistence beats talent", blurb: "Persistence is a state of mind that can be cultivated." },
    ],
  },
  {
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen Covey",
    hook: "Covey's timeless framework for personal and professional effectiveness — still assigned in business schools and boardrooms decades later.",
    concepts: [
      { title: "Be proactive", blurb: "You are responsible for your own choices, not your circumstances." },
      { title: "Begin with the end in mind", blurb: "Define your destination before you take the first step." },
      { title: "Put first things first", blurb: "Prioritize what matters most, not just what feels urgent." },
      { title: "Sharpen the saw", blurb: "Renew yourself continuously — mind, body, and spirit." },
    ],
  },
  {
    title: "The Millionaire Next Door",
    author: "Thomas Stanley",
    hook: "Stanley's research shattered the stereotype of what a millionaire looks like — most build wealth quietly, through discipline, not display.",
    concepts: [
      { title: "Live below your means", blurb: "Real wealth is built by spending less than you earn." },
      { title: "Wealth is what you keep", blurb: "Net worth matters more than the car in your driveway." },
      { title: "Frugality builds fortunes", blurb: "Discipline in small spending compounds into large fortunes." },
      { title: "Avoid status spending", blurb: "Looking rich and being rich are opposites." },
    ],
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    hook: "Housel argues that financial success is less about what you know and more about how you behave under uncertainty.",
    concepts: [
      { title: "Behavior beats math", blurb: "Doing well with money has little to do with how smart you are." },
      { title: "Compounding takes patience", blurb: "Wealth grows quietly, over long stretches of time." },
      { title: "Room for error", blurb: "Plan for the plan not going as planned." },
      { title: "Wealth is unseen", blurb: "True wealth is the money you didn't spend." },
    ],
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    hook: "Clear's blueprint for building good habits and breaking bad ones — small, consistent systems beat big, sporadic effort.",
    concepts: [
      { title: "1% better every day", blurb: "Tiny gains compound into remarkable results over time." },
      { title: "Systems over goals", blurb: "You don't rise to your goals, you fall to your systems." },
      { title: "Habit stacking", blurb: "Anchor a new habit to one you already have." },
      { title: "Identity-based habits", blurb: "Change who you believe you are, and behavior follows." },
    ],
  },
  {
    title: "The Intelligent Investor",
    author: "Benjamin Graham",
    hook: "Warren Buffett called it \"by far the best book on investing ever written.\" Graham's value-investing principles still hold up.",
    concepts: [
      { title: "Margin of safety", blurb: "Always leave room for being wrong." },
      { title: "Mr. Market", blurb: "Treat the market's mood swings as an opportunity, not a guide." },
      { title: "Value vs. price", blurb: "Price is what you pay, value is what you get." },
      { title: "Defensive investing", blurb: "Protect capital first, chase returns second." },
    ],
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    hook: "Thiel's contrarian playbook for building companies that create something genuinely new, not incrementally better.",
    concepts: [
      { title: "Build something new", blurb: "Going from 0 to 1 creates value copying never can." },
      { title: "Monopoly vs. competition", blurb: "Competition destroys profits — aim to be the only one." },
      { title: "Secrets worth finding", blurb: "Great companies are built on truths few others see." },
      { title: "The power law", blurb: "A small number of bets drive almost all the returns." },
    ],
  },
  {
    title: "The Lean Startup",
    author: "Eric Ries",
    hook: "Ries popularized a scientific approach to building startups — test fast, learn faster, avoid wasted work.",
    concepts: [
      { title: "Build-measure-learn", blurb: "Ship fast, measure results, learn faster than the competition." },
      { title: "Minimum viable product", blurb: "Test your riskiest assumption with the smallest possible product." },
      { title: "Validated learning", blurb: "Progress means proven learning, not just shipped features." },
      { title: "Pivot or persevere", blurb: "Data tells you when to change direction and when to push on." },
    ],
  },
  {
    title: "The E-Myth Revisited",
    author: "Michael Gerber",
    hook: "Gerber explains why most small businesses fail and how to build one that runs without you.",
    concepts: [
      { title: "Work ON the business", blurb: "Stop being trapped in daily tasks — build the business itself." },
      { title: "Systems run the business", blurb: "Documented systems create consistency people can't." },
      { title: "Entrepreneur vs. technician", blurb: "Technical skill and business ownership are different games." },
      { title: "Franchise mindset", blurb: "Design your business as if you'll franchise it on day one." },
    ],
  },
];

function dayOfYear(date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 1);
  const current = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  return Math.floor((current - start) / 86400000);
}

export function pickBookOfDay(date = new Date()) {
  const index = dayOfYear(date) % BOOKS.length;
  return BOOKS[index];
}
