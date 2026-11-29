import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Blog from '../models/Blog.js'

dotenv.config()

const blogs = [
  {
    title: 'Building Modern Apps with AI-Powered Tools',
    subTitle: 'How developers are shipping faster with smarter workflows',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
    isPublished: true,
    description: `<h1>Building Modern Apps with AI-Powered Tools</h1>
<p>Artificial intelligence is no longer a futuristic add-on. It is becoming a daily companion for product teams, engineers, and designers who want to move from idea to launch with less friction.</p>
<h2>1. Start with a clear problem</h2>
<p>Before choosing a model or tool, define the user pain you want to solve. AI works best when the outcome is measurable: faster support replies, cleaner code reviews, or smarter recommendations.</p>
<h2>2. Use AI where it compounds speed</h2>
<ul>
<li>Drafting boilerplate and tests</li>
<li>Summarizing logs and error reports</li>
<li>Generating first-pass UI copy and documentation</li>
</ul>
<h2>3. Keep humans in the loop</h2>
<p>Treat AI output as a strong draft, not a final decision. Review security-sensitive changes, validate business logic, and keep ownership of architecture choices.</p>
<h2>4. Ship iteratively</h2>
<p>Release a thin vertical slice, collect feedback, and improve. A small published feature beats a perfect plan that never ships.</p>
<p><strong>Takeaway:</strong> The best teams use AI to remove busywork so they can focus on judgment, craft, and product quality.</p>`
  },
  {
    title: 'From Idea to MVP: A Practical Startup Roadmap',
    subTitle: 'A simple plan founders can follow in the first 90 days',
    category: 'Startup',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1600&q=80',
    isPublished: true,
    description: `<h1>From Idea to MVP: A Practical Startup Roadmap</h1>
<p>Most startups do not fail because of a bad idea. They fail because they build too much before learning what customers actually need.</p>
<h2>Week 1–2: Validate the problem</h2>
<p>Talk to real users. Ask what they tried, what broke, and what they would pay for. Look for repeated pain, not polite compliments.</p>
<h2>Week 3–6: Build a focused MVP</h2>
<ul>
<li>One core workflow</li>
<li>One clear value proposition</li>
<li>One channel to find early users</li>
</ul>
<h2>Week 7–12: Learn and refine</h2>
<p>Track activation, retention, and willingness to pay. Cut features that do not move those numbers.</p>
<h2>Founder checklist</h2>
<p>Keep your roadmap flexible. A startup roadmap is a guide for learning, not a contract with the future.</p>
<p><strong>Takeaway:</strong> Speed matters, but learning speed matters more.</p>`
  },
  {
    title: 'Design a Calmer Daily Lifestyle That Actually Sticks',
    subTitle: 'Small routines that improve energy, focus, and balance',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1600&q=80',
    isPublished: true,
    description: `<h1>Design a Calmer Daily Lifestyle That Actually Sticks</h1>
<p>A better lifestyle is less about dramatic resets and more about repeatable systems you can keep on busy days.</p>
<h2>1. Protect your mornings</h2>
<p>Give the first hour a simple structure: hydrate, move, and plan three priorities. Avoid opening messages before you decide what matters.</p>
<h2>2. Build energy, not just discipline</h2>
<ul>
<li>Sleep on a consistent schedule</li>
<li>Eat meals that keep you steady</li>
<li>Take short walks between deep work blocks</li>
</ul>
<h2>3. Reduce decision fatigue</h2>
<p>Automate the boring choices: similar breakfasts, a weekly meal plan, and a fixed shutdown ritual at night.</p>
<h2>4. Review weekly</h2>
<p>Every Sunday, ask what gave you energy and what drained it. Adjust one habit at a time.</p>
<p><strong>Takeaway:</strong> Consistency beats intensity. Design a life you can repeat.</p>`
  },
  {
    title: 'Smart Money Habits for Young Professionals',
    subTitle: 'A clear framework for saving, investing, and staying flexible',
    category: 'Finance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80',
    isPublished: true,
    description: `<h1>Smart Money Habits for Young Professionals</h1>
<p>Financial confidence comes from simple systems. You do not need a complicated portfolio to make strong progress early in your career.</p>
<h2>1. Pay yourself first</h2>
<p>Automate savings on payday. Start with an emergency fund of three to six months of expenses before aggressive investing.</p>
<h2>2. Separate needs, wants, and goals</h2>
<ul>
<li>Needs: rent, utilities, groceries</li>
<li>Wants: lifestyle spending</li>
<li>Goals: investments, skills, travel funds</li>
</ul>
<h2>3. Invest consistently</h2>
<p>Use low-cost index funds or diversified instruments you understand. Time in the market usually beats perfect timing.</p>
<h2>4. Avoid lifestyle creep</h2>
<p>When income rises, increase savings rate before increasing fixed expenses.</p>
<p><strong>Takeaway:</strong> Wealth is built by boring, repeated decisions made early and often.</p>`
  },
  {
    title: 'Remote Work Tech Stack for Productive Teams',
    subTitle: 'The tools and habits that keep distributed teams aligned',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80',
    isPublished: true,
    description: `<h1>Remote Work Tech Stack for Productive Teams</h1>
<p>Great remote teams are not defined by more tools. They are defined by clear communication habits supported by the right stack.</p>
<h2>Core layers</h2>
<ul>
<li><strong>Async docs:</strong> Notion, Confluence, or Google Docs for decisions</li>
<li><strong>Task flow:</strong> Linear, Jira, or Trello for ownership</li>
<li><strong>Chat:</strong> Slack or Teams for quick coordination</li>
<li><strong>Meetings:</strong> short, agenda-driven calls only when needed</li>
</ul>
<h2>Make work visible</h2>
<p>Write updates where the team can find them later. A written decision saves five follow-up meetings.</p>
<h2>Protect deep work</h2>
<p>Create focus blocks, reduce @channel noise, and keep standups concise.</p>
<h2>Measure what matters</h2>
<p>Track delivery quality, cycle time, and customer outcomes instead of online presence.</p>
<p><strong>Takeaway:</strong> Choose fewer tools, write more clearly, and design for trust.</p>`
  }
]

async function seed() {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/quickblog`)
    await Blog.deleteMany({})
    const created = await Blog.insertMany(blogs)
    console.log(`SEEDED_${created.length}_BLOGS`)
    await mongoose.disconnect()
    process.exit(0)
  } catch (error) {
    console.error('SEED_FAIL:', error.message)
    process.exit(1)
  }
}

seed()
