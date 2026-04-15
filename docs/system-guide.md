# Full Focus System Guide for Todoist

This is the authoritative reference for using the Michael Hyatt Full Focus System inside Todoist Pro. It documents every concept, workflow, and tool configuration you need to build a deliberate, integrated productivity system across all nine life domains.

## How This System Works

The Full Focus System maps to Todoist through five core concepts:

- **Projects** hold workflows (rituals, goals, weekly cycles, project work)
- **Sections** subdivide projects (morning vs. evening rituals, quarterly goal groups)
- **Labels** classify tasks across workflows (life domains, energy levels, workflow states)
- **Filters** create views that replicate Full Focus "pages" (Daily Big 3, Weekly Big 3, ritual checklists)
- **Recurring tasks** embed rituals and reviews into your calendar with automatic streak tracking

The system operates at four nested rhythms, each cascading from above:

1. **Annual Planning** — Set 8 goals across life domains, allocate by quarter
2. **Quarterly Rhythm** — Quarterly Big 3 (2-3 goals), 5-step preview process
3. **Weekly Rhythm** — Weekly Big 3, 7-step Weekly Preview, rejuvenation planning
4. **Daily Rhythm** — Daily Big 3, 4 daily rituals, moment-to-moment task execution

Each rhythm feeds the one below it. Your quarterly goals inform your weekly focus. Your weekly priorities determine today's Big 3. Your daily discipline builds the weeks. The four rituals protect the system itself.

## Your Todoist Structure

### Projects at a Glance

| Project | Purpose | View |
|---------|---------|------|
| **Rituals** | 4 daily ritual checklists (Morning, Workday Startup, Workday Shutdown, Evening) | List |
| **Goals** | Annual and quarterly goal management (SMARTER framework) | List |
| **Weekly** | Weekly Big 3 and the 7-step Weekly Preview process | List |
| **Projects** | Active work projects (this is your Kanban for ongoing initiatives) | Board |
| **Someday/Maybe** | Deferred ideas and future tasks (staging area, not actionable yet) | List |
| **Reference** | Non-actionable reference material (Ideal Week template, domain descriptions, SMARTER notes) | List |
| **Full Focus Onboarding** | Guided setup walkthrough (archive when complete) | List |
| **Inbox** | Built-in capture bucket for quick adds, email forwards, voice capture | List |

### Labels: Your Task Classifications

You have 20 labels organized in four categories. Use them consistently to unlock filters and insights.

#### Life Domains (9 labels — one per Full Focus domain)

These labels mark which life area a task serves. Each task should typically have one domain label.

| Label | Color | Domain | Purpose |
|-------|-------|--------|---------|
| `body` | Berry | Body | Physical health: sleep, nutrition, movement, medical care |
| `mind` | Blue | Mind | Intellectual growth, learning, emotional regulation, skill development |
| `spirit` | Violet | Spirit | Purpose, meditation, prayer, connection to something transcendent |
| `love` | Red | Love | Romantic partnerships and intimate relationships |
| `family` | Orange | Family | Blood relatives or chosen family; intentional connection |
| `community` | Yellow | Community | Friends, neighbors, volunteering, broader social connections |
| `money` | Green | Money | Financial health: saving, spending, giving, investing, planning |
| `work` | Teal | Work | Career performance, meaningful contribution, professional growth |
| `hobbies` | Mint Green | Hobbies | Activities pursued for joy, pleasure, and creativity |

#### Workflow Labels (6 labels — mark task status and context)

These labels show what state a task is in or what type of action it requires.

| Label | Color | Meaning | When to Use |
|-------|-------|---------|------------|
| `big3` | Red | This is one of your 3 most important tasks today | Applied during Workday Startup; max 3 per day |
| `weekly_big3` | Blue | This is one of your 3 weekly focus areas | Applied during Weekly Preview; max 3 per week |
| `quarterly_big3` | Orange | This is one of your 2-3 quarterly goals | Applied during Quarterly Preview; max 3 per quarter |
| `delegated` | Grey | Delegated to someone else | Applied when you assign work; update when delegating |
| `waiting` | Light Grey | Waiting for someone's response | Applied to tasks blocked by others; checked during Daily Startup and Weekly Preview |
| `review` | Violet | Needs review or reflection before completion | Applied to milestone tasks, goals, or projects requiring assessment |

#### Energy & Context Labels (3 labels — match tasks to your energy state)

These help you batch work and protect deep focus time.

| Label | Color | Meaning | When to Use |
|-------|-------|---------|------------|
| `deep_work` | Charcoal | Requires focused, uninterrupted time (≥90 min block) | Applied to complex work, creative work, thinking work |
| `shallow` | Taupe | Can be done in fragments or between meetings | Applied to admin, email, logistics, low-cognitive tasks |
| `quick_win` | Green | Under 5 minutes; momentum builder | Applied to small completions that create energy |

#### Goal Type Labels (2 labels — distinguish goal flavors)

These clarify what you're tracking and how.

| Label | Color | Meaning | When to Use |
|-------|-------|---------|------------|
| `achievement` | Teal | One-time accomplishment with a clear finish line | Applied to quarterly goals that are projects or milestones |
| `habit` | Mint Green | Recurring behavior target; tracked via Habit Tracker | Applied to quarterly goals that are habits (exercise, meditation, reading) |

### Filters: Your Full Focus Views

Filters are saved searches that replicate Full Focus planner pages. Use the specific filter names below to navigate your system.

#### Daily Ritual Filters (7 filters)

Open these during each daily ritual to see only ritual tasks for that time.

| Filter Name | Query | When to Use |
|-------------|-------|------------|
| **Morning Ritual** | `#Rituals & /Morning & today` | Before work — hydration, spiritual practice, exercise, planning |
| **Workday Startup** | `#Rituals & /Workday\ Startup & today` | Start of work — set Daily Big 3, preview calendar, process inbox |
| **Workday Shutdown** | `#Rituals & /Workday\ Shutdown & today` | End of work — close tabs, capture loose ends, review weekly progress |
| **Evening Ritual** | `#Rituals & /Evening & today` | Before bed — prep for tomorrow, journal, low-stim activity |
| **All Rituals Today** | `#Rituals & today` | Overview of all rituals for the day (use to verify completeness) |

#### Daily Work Filters (2 filters)

| Filter Name | Query | When to Use |
|-------------|-------|------------|
| **Daily Big 3** | `@big3 & (today \| overdue)` | Your top 3 priorities for today — open first in the morning |
| **Today All** | `(today \| overdue)` | Every task due today or overdue — your full day's workload |

#### Weekly Filters (2 filters)

| Filter Name | Query | When to Use |
|-------------|-------|------------|
| **Weekly Big 3** | `@weekly_big3 & 7\ days` | Your 3 weekly focus areas — opened during Weekly Preview and throughout the week |
| **This Week** | `7\ days & !#Rituals` | Everything due this week (excluding rituals) — context for weekly planning |

#### Goal Filters (2 filters)

| Filter Name | Query | When to Use |
|-------------|-------|------------|
| **Quarterly Goals** | `#Goals & @quarterly_big3` | Your 2-3 quarterly focus goals — reviewed during Quarterly Preview and Weekly Preview |
| **All Goals** | `#Goals` | All goals across all quarters — opened during Quarterly Preview and Annual Planning |

#### Workflow Context Filters (6 filters)

These help you manage delegation, waiting items, energy states, and special statuses.

| Filter Name | Query | When to Use |
|-------------|-------|------------|
| **Delegated** | `@delegated` | Tasks you've assigned to others — check weekly to follow up |
| **Waiting On** | `@waiting` | Tasks blocked waiting for others' responses — check weekly and daily startup |
| **Deep Work Today** | `@deep_work & (today \| overdue)` | Complex work needing focus — schedule these in peak energy hours |
| **Quick Wins** | `@quick_win & (today \| 7\ days)` | Small tasks for momentum — use between meetings to maintain energy |
| **Overdue** | `overdue` | Tasks past their due date — review daily to catch and reschedule |
| **Unscheduled** | `no\ date & !#Someday/Maybe & !#Reference & !#Full\ Focus\ Onboarding` | Tasks without due dates (excluding someday/maybe and reference) — assign dates during startup |

#### Life Domain Filters (9 filters)

One filter per domain. Open these during Quarterly and Weekly previews to assess domain-specific progress.

| Filter Name | Query | When to Use |
|-------------|-------|------------|
| **Domain: Body** | `@body` | Review body/health tasks during domain assessment |
| **Domain: Mind** | `@mind` | Review mind/learning tasks during domain assessment |
| **Domain: Spirit** | `@spirit` | Review spirit/purpose tasks during domain assessment |
| **Domain: Love** | `@love` | Review love/relationship tasks during domain assessment |
| **Domain: Family** | `@family` | Review family tasks during domain assessment |
| **Domain: Community** | `@community` | Review community/social tasks during domain assessment |
| **Domain: Money** | `@money` | Review financial tasks during domain assessment |
| **Domain: Work** | `@work` | Review work/career tasks during domain assessment |
| **Domain: Hobbies** | `@hobbies` | Review hobby/creative tasks during domain assessment |

### Priority Convention

Todoist offers four priority levels. Use them consistently:

- **p1 (Red)** — Big 3 (quarterly or daily). Reserve for your 2-3 most important tasks in any period.
- **p2 (Orange)** — Important but not Big 3. Work on these after Big 3 is in motion.
- **p3 (Yellow)** — Nice-to-have, can be deferred. Fills gaps in the day.
- **p4 (Default)** — Standard priority. The default for most tasks.

Do not use priorities for energy levels — use labels (`@deep_work`, `@shallow`, `@quick_win`) instead.

---

## Daily Rhythm

The four daily rituals create the foundation of the Full Focus System. They are not optional extras — they are the operating system of your life. Each ritual is 15-30 minutes and protects a critical part of your day.

### Morning Ritual (15-30 minutes)

**When**: Before work, ideally 6:00 AM  
**Filter to open**: "Morning Ritual"  
**Recurring cadence**: Every day

The morning ritual sets your internal state and primes you for intentional action.

**Ritual steps:**

1. **Hydrate** — Drink 12 oz of water. Rehydrate after sleep; prepare your nervous system.
2. **Spiritual practice** — Meditation, prayer, journaling, or reflection. 5-10 minutes of connection to purpose.
3. **Journal / reflect** — Write down your wins from yesterday, what you're grateful for, and what matters today.
4. **Exercise / movement** — 15-20 minutes. Walk, yoga, strength training, or any physical activity. Non-negotiable.
5. **Review planner and preview the day** — Open Todoist. Scan your calendar. Identify potential obstacles. Feel ready.

**In Todoist:**
- Open the "Morning Ritual" filter to see only today's ritual tasks.
- Complete each task as you go. The Habit Tracker extension will track consecutive days.
- Customization: The tasks above are defaults. Replace them with your actual morning routine (e.g., coffee, stretching, shower).

**Why this works**: Morning ritual is the highest-ROI 30 minutes of your day. It sets your nervous system to calm and intentional, primes your brain for focus, and creates a sense of mastery before the day gets reactive. After 70 consecutive days, it becomes automatic—the foundation you build everything else on.

**Habit target**: 70 consecutive days. After this, the ritual feels impossible to skip. It's the first habit to establish.

---

### Workday Startup Ritual (30 minutes max)

**When**: Start of your work day, ideally 8:30 AM  
**Filter to open**: "Workday Startup", then "Daily Big 3"  
**Recurring cadence**: Every weekday

Workday startup bridges your personal morning into professional work. It clarifies what matters today and prevents the week from controlling you.

**Three core practices:**

#### 1. Set Your Daily Big 3

Your Daily Big 3 are your three most important deliverables or outcomes for today. Not busy-work. Not routine. The three things that, if completed, would make today successful.

**How to do it in Todoist:**
- Open your Inbox, Projects, and Goals to see what's available.
- Identify 3 tasks that represent your three most important focuses.
- Apply the `@big3` label to exactly three tasks (no more).
- Set their priority to p1.
- Pin them mentally — these get your best energy.

**Criteria for Big 3:**
- Tied to quarterly goals where possible.
- One typically from work, one from a personal domain (health, family, finances, etc.), one flexible.
- Achievable within today's constraints (not impossible).
- Personally meaningful, not just what others expect.

**In Todoist**: The "Daily Big 3" filter shows only tagged tasks. Throughout the day, return to this filter as your north star.

#### 2. Preview Your Calendar

Your calendar and task list must align. Conflict kills intention.

**What to do:**
- Open your Google Calendar / Outlook / Apple Calendar alongside Todoist.
- Scan every meeting, commitment, and time block for today.
- Mentally assign your Big 3 to specific time windows (e.g., 9-11am for deep work, 2-3pm for collaborative task).
- Identify back-to-back meetings that will drain energy.
- Flag any conflicts or scheduling opportunities.

**In Todoist**: The recurring task "Preview calendar" reminds you to do this—it takes 5 minutes.

#### 3. Process Inbox to Zero

Your Inbox is a capture bucket, not a holding pattern. Each item needs a decision.

**Triage each task:**
- **Do it now** (under 2 min)? Complete it.
- **Schedule it**? Assign a due date and project. Apply a domain label.
- **Delegate it**? Apply `@delegated` label, add the person's name in description, move to appropriate project.
- **Someday/Maybe it**? Move to the "Someday/Maybe" project if it's not ready.
- **Delete it**? Archive if it no longer matters.

This is sacred time. The goal is zero items remaining, so your Inbox stays a true capture mechanism, not a to-do list.

**In Todoist**: Use the Inbox naturally; it's your quick-add capture target. Process it during Workday Startup. If anything is older than a week, decide its fate immediately.

---

### During the Day: Working from Filters

Once your Big 3 are set, your day becomes simple: work the filters, in order.

**Work from your Daily Big 3 filter first.**
- These are your highest-leverage tasks. Protect 2-3 hours of focus time for them.
- Use the `@deep_work` label and the "Deep Work Today" filter to batch focus blocks.
- Protect this time from meetings and interruptions.

**When Big 3 momentum slows**, switch to "Today All" filter to see what else is ready.
- Handle quick tasks under 5 minutes (use the "Quick Wins" filter for these).
- Batch shallow work (email, admin, logistics) into defined windows, not throughout the day.
- Use `@shallow` label to group tasks that don't require focus.

**Capture continuously:**
- Todoist Quick Add: Hit `Q` to open the quick add dialog anywhere.
- Use `@label` and `#Project` syntax in quick add (e.g., "Write Q2 goals #Goals @work").
- Email forwarding: Forward emails to your project-specific Todoist addresses for capture.
- Ramble: Use Todoist's voice-to-task feature on mobile to capture while moving.

**If you go overdue:**
- Open the "Overdue" filter once daily to see what's past due.
- Reschedule ruthlessly. Past due dates are planning failures, not moral failures. Fix the plan.

**Use priorities strategically:**
- p1 = Big 3 only.
- p2 = Important but not Big 3 (maybe work on these after Big 3 momentum).
- p3 = Nice-to-have (tackle if energy permits).
- p4 = Standard (default).

**Energy management during the day:**
- Peak energy hours (usually 8am-12pm)? Work `@deep_work` tasks.
- Post-lunch dip (usually 1-3pm)? Process email, run meetings, handle `@shallow` tasks.
- Late afternoon? Use "Quick Wins" filter for small completions to maintain momentum.
- Late evening? Avoid starting new work. Use this for planning tomorrow.

---

### Workday Shutdown Ritual (30 minutes max)

**When**: End of your work day, ideally 5:30 PM (HARD STOP)  
**Filter to open**: "Workday Shutdown"  
**Recurring cadence**: Every weekday

The workday shutdown is a boundary between work and personal life. It prevents work from bleeding into evening and ensures tomorrow starts clear.

**Ritual steps:**

1. **Close all browser tabs and power down workspace** — Literally close tabs, close documents, shut down projects. Create a physical signal that work has ended.

2. **Capture loose ends** — Write down anything unfinished, any idea you don't want to forget, any commitment you made. Use Todoist Inbox for quick capture. Don't try to finish everything; just capture what's incomplete.

3. **Review Weekly Big 3 progress** — Open the "Weekly Big 3" filter. Assess what you completed this week toward each of the three. Mark any completed ones as done. This is a weekly progress check embedded in daily practice.

4. **Identify candidates for tomorrow's Daily Big 3** — Scan your Inbox and "This Week" filter. What's most important to focus on tomorrow? Make mental note; you'll formalize these in tomorrow's Workday Startup.

**In Todoist**: Open the "Workday Shutdown" filter to see the four steps. Complete each one intentionally. The last step (prep tomorrow) should take 2-3 minutes—just mental note, not detailed planning.

**Why this works**: Shutdown creates closure, which allows your brain to rest. Without it, work tasks loop in your mind all evening. With shutdown, you know everything is captured and your brain is free.

**Time protection**: 5:30 PM is a HARD STOP. Not 6pm. Not "when work is done" (it never is). 5:30 PM. This boundary teaches your nervous system to be more focused during work hours because time is finite.

---

### Evening Ritual (15-30 minutes)

**When**: Before bed, ideally 9:00 PM  
**Filter to open**: "Evening Ritual"  
**Recurring cadence**: Every day

The evening ritual prepares you for restorative sleep and sets up tomorrow's success.

**Ritual steps:**

1. **Devices to charging tray** — All phones, tablets, computers go to a charging station away from your bedroom. No devices in bed.

2. **Low-stimulation reading** (20+ minutes) — Fiction, poetry, memoirs, nature writing. Not news, social media, or work. Something that engages your mind but calms your nervous system.

3. **Daily Win — write one win for today** — Open the task "Daily Win" and add a comment with one thing you accomplished or experienced today that mattered. This trains your brain to notice progress.

4. **Prep for tomorrow** (5-10 minutes) — Lay out clothes, pack your bag, set your coffee maker. Create friction to starting tomorrow smoothly.

**In Todoist**: Open "Evening Ritual" filter. Each task is a step. Customization: Replace reading with whatever helps you wind down (walk, bath, yoga).

**Sleep priority**: "Sleep is more important than exercise the next day." If you're sacrificing sleep to finish the evening ritual, stop the ritual and sleep. Sleep drives everything else.

---

## Weekly Rhythm

### The Weekly Preview (30 minutes, every Sunday at 4:00 PM)

The Weekly Preview is the second-most important ritual (after daily Big 3). It closes one week and opens the next. Do not skip it. After 13 consecutive weeks, your quarterly goal progress becomes visible.

**Schedule it NOW** on your calendar. "What gets scheduled gets done."

**Open the filter**: "Weekly Preview" — you'll see the 7 recurring tasks for this week.

#### Step 1: Record This Week's Wins

Open any task description or comment field. Write 1-3 wins from the past week. What happened that you're proud of? What worked? What did you accomplish?

Examples:
- Completed Q2 goals project kickoff
- Took my kids hiking three times
- Finished the data pipeline project
- Had three quality conversations with my partner
- Exercised every day this week

Why: Your brain defaults to what went wrong. Intentional win-logging trains it to notice progress, which maintains motivation and energy.

#### Step 2: Analyze This Week's Big 3 Results

Open the "Weekly Big 3" filter. Review your three focus areas for the week.

For each:
- Did you complete it? If yes, mark it done. Feel the accomplishment.
- Did you make progress? If yes, note what happened (comment on the task).
- Did you not touch it? Analyze why. Was it blocked? Deprioritized? Unclear? Use this data for next week.

This is not judgment. It's feedback. You're training yourself to understand your own patterns.

#### Step 3: Goal Review — Read Your Goals Aloud

Open the "All Goals" filter. You'll see all goals across all quarters.

For your current quarterly goals (Q2 2026 or later):
- Read each goal aloud. Yes, literally speak it.
- Ask: "Did I move this forward this week? How?"
- Ask: "What's the next micro-step?"
- Update the task or add a comment with progress.

Why read aloud? Your brain processes spoken words differently. It creates emotional resonance and clarity.

#### Step 4: List Sweep — Scan for Deferred and Delegated Items

Open the "Delegated" filter. Did anyone complete tasks you assigned? Move them out of delegated or follow up.

Open the "Waiting On" filter. Has anyone responded to something you're waiting for? If yes, move back to active work. If no and it's been >1 week, send a friendly reminder.

Scan your "Someday/Maybe" project for anything that should move to active work in the coming quarter.

#### Step 5: Plan 3 Rejuvenation Activities for Next Week

Open the "Weekly" project > "Rejuvenation" section. Add 3 activities you'll do next week that refill your energy.

Examples:
- Friday happy hour with friends
- Saturday morning hike
- Sunday breakfast with family
- Wednesday lunch outside
- Thursday yoga class
- Movie night with partner

These are non-negotiable. Energy is fuel. Without rejuvenation, you'll burn out.

#### Step 6: Set Next Week's Big 3 (Priority task)

This is the most important step. All other steps feed this.

Open the "Weekly Big 3" section in the Weekly project. Add or update three tasks that represent your three weekly focus areas.

These should:
- Tie to your quarterly goals where possible (refer to "All Goals" filter).
- Be specific, achievable outcomes (not vague projects).
- Balance work, personal, and maintenance domains.
- Feel stretching but realistic for one week.

Label each with `@weekly_big3`. These now show up in the "Weekly Big 3" filter for the whole week.

Examples of weekly Big 3:
- Complete project proposal draft (work)
- Schedule and complete family dinner planning (family)
- Set up quarterly financial review (money)

Or:
- Deliver client presentation (work)
- Start meditation habit (spirit)
- Resolve supplier conflict on Project X (work)

#### Step 7: Review Next Week's Calendar for Conflicts

Open your Google / Outlook calendar. Scan next week.

- Are there back-to-back meetings that block focus time?
- Is there a travel day you need to plan around?
- Are there personal commitments that affect your week?
- When is your best energy window next week?

Make mental note. You'll use this during next week's Workday Startup to schedule your Big 3 strategically.

**Duration**: 30 minutes total. If you're taking longer, you're overthinking. Weekly Preview is triage, not detailed planning.

**After completion**: The CLI will auto-generate a weekly summary if you run `fullfocus review --period weekly`. This creates an archive of your weekly reflections.

**Habit target**: 13 consecutive weeks without skipping. After one full quarter of Weekly Previews, you'll see clear patterns: what works, what doesn't, where you're strong, where you struggle. This data drives your next Quarterly Preview.

---

## Quarterly Rhythm

### The Quarterly Preview (2 hours, at start of each quarter)

Your quarters are:
- **Q1**: February - April
- **Q2**: May - July
- **Q3**: August - October
- **Q4**: November - January

The Quarterly Preview is where you decide what matters next, based on what you've learned. Do it right and your quarter becomes focused. Skip it and you'll be pulled in every direction.

**Schedule it NOW** — Block 2 hours on your calendar this weekend. "What gets scheduled gets done." Find a comfortable, distraction-free location.

#### Step 1: Celebrate — List Wins from the Past Quarter

Before you review failures or shortfalls, celebrate what happened.

Scan all nine life domains:

- **Body**: What did you do for your health? Workouts, sleep, medical care, nutrition?
- **Mind**: What did you learn? Books, courses, new skills?
- **Spirit**: How did you connect to purpose? Meditation, prayer, volunteer work?
- **Love**: How did your romantic relationship deepen?
- **Family**: What quality time did you have with family?
- **Community**: Who did you connect with? Friendships, volunteering?
- **Money**: What financial progress did you make?
- **Work**: What did you accomplish professionally?
- **Hobbies**: What did you create or enjoy?

Write these wins in a task comment or document. Be generous. Your last quarter probably went better than you think.

#### Step 2: Unearth Lessons — What Worked? What to Change?

For each win, ask:
- **What will I continue?** What worked so well that I should keep doing it?
- **What will I change?** What didn't work? What felt forced or draining?

Examples:
- "I kept a morning ritual for 60 days. I'll continue it next quarter."
- "I neglected hobbies. I'll dedicate Friday evening to creative time next quarter."
- "I had three strong work projects. Two succeeded; one stalled. I'll prototype faster next quarter."

Write these as intention statements, not regrets. Convert information into direction.

#### Step 3: Decide Priorities Using the Four Rs

For each goal from last quarter, apply the Four Rs:

1. **Recommit** — This goal still matters. Keep it as-is next quarter.
2. **Revise** — This goal matters but the target needs adjustment. Maybe the deadline was too tight, or the scope was too big.
3. **Remove** — This goal doesn't matter anymore. Eliminate it to create margin.
4. **Replace** — This goal's context has changed. Replace it with something more relevant.

This is where you create focus. You can't do everything. The Four Rs force prioritization.

#### Step 4: Set Your Quarterly Big 3 — Create 2-3 Goals Using SMARTER Framework

In the "Goals" project > "Q2 2026" section (or current quarter), create 2-3 new goal tasks.

**SMARTER Framework** — Every goal should be:

- **Specific**: Clearly defined, not vague. "Get healthier" → "Run 3x/week, 30 min each"
- **Measurable**: Has a metric or finish line. "Read more" → "Read 20 books this quarter"
- **Actionable**: Starts with a verb. "Good communication with team" → "Hold weekly 1-on-1s with all direct reports"
- **Risky**: Stretches you. Feels ambitious but possible.
- **Timebound**: Has a by-when date. Specific quarter (Q2), or specific date (May 31).
- **Exciting**: Personally motivating. You genuinely want this.
- **Relevant**: Aligns with your values and the season of life you're in.

**Examples of SMARTER goals:**

Achievement goal:
- "Complete project proposal and secure client buy-in by May 31" (work, achievement)
- "Design and launch quarterly review dashboard for team by June 15" (work, achievement)

Habit goal:
- "Establish daily meditation practice: 10 min every morning at 6:30am for 70 days starting April 15" (spirit, habit)
- "Walk 3x per week (Mon/Wed/Fri at 6pm) for all 13 weeks of Q2" (body, habit)

**In Todoist:**
- Create each goal as a task in Goals project > current quarter section.
- Apply label `@quarterly_big3`.
- Apply label `@achievement` or `@habit` (label indicates goal type).
- Apply the relevant domain label (`@work`, `@body`, `@spirit`, etc.).
- Set due date to last day of quarter (e.g., June 30 for Q2).

#### Step 5: Write Goal Details as Sub-tasks

For each goal, add sub-tasks covering:

1. **Key Motivations** — Why does this goal matter? What will change if you achieve it? What happens if you don't?
2. **Next Steps** — What are the first 3-5 actions you'll take in the first week?
3. **Celebration Plan** — How will you celebrate when it's done? What does success feel like?

For **achievement goals**:
- Include milestones (quarterly goals often have 3-4 checkpoints).
- Include blockers or dependencies (what could derail this?).
- Include success metrics (how will you know it's done?).

For **habit goals**:
- Specify start date (e.g., Monday, April 15).
- Specify frequency (daily, 3x/week, etc.).
- Specify time trigger (when in your day does this happen?).
- Specify streak target (aim for 70 consecutive days; once you hit 70, it's neurologically baked in).
- Create a corresponding recurring task in the relevant project (e.g., "Meditation" task in Rituals > Morning, recurring every day at 6:30am).

**Why sub-tasks?** They break the goal into digestible pieces. You'll review them weekly during your Weekly Preview. As you complete sub-tasks, the parent goal shows progress.

#### Step 6: Plan the Big Picture

In your calendar (Google Calendar / Outlook), mark:
- Q2 start and end dates
- Major deadlines (project launches, travel, financial deadlines)
- Holidays and time off
- Quarterly Review date (for next quarter)
- Major milestones from your goals

This is a sanity check. Can you realistically achieve your 3 goals given what's scheduled? If not, adjust the goals.

---

## Annual Planning

Once per year (typically December/January), you'll design your 8 annual goals and allocate them across four quarters.

**LifeScore Assessment**: Start by taking the LifeScore Assessment at **assessments.fullfocus.co/lifescore**. It's 72 questions across all 9 domains, takes 10-15 minutes, and gives you a 1-100 score per domain. Your scores tell you which domains need intentional goal attention.

**Example LifeScore results:**
- Work: 82 (strong, maintain)
- Body: 60 (needs focus — schedule health goals in Q1-Q2)
- Mind: 75 (good, add one learning goal)
- Spirit: 70 (good, add meditation goal)
- Family: 65 (needs focus — schedule family time goals)

**Design 8 annual goals** (roughly one per domain, or concentrated in weak domains):

In the "Goals" project > "Annual Overview" section, create 8 goal tasks using the same SMARTER framework:

- Each goal spans roughly one quarter (you'll allocate them during Annual Planning).
- Each gets labeled with its domain and `@achievement` or `@habit`.
- Each has a due date at end of year (Dec 31) as a meta-deadline.
- Each has sub-tasks for motivations, next steps, and celebration.

**Allocate by quarter**: Once your 8 goals are designed, decide which quarter each lands:

- Q1 (Feb-Apr): High-priority goals for spring. Maybe body, mind, community.
- Q2 (May-Jul): Summer focus. Maybe work, family, hobbies.
- Q3 (Aug-Oct): Fall focus. Maybe work projects, finance, planning.
- Q4 (Nov-Jan): Holiday season. Maybe spirit, love, community, year-end review.

Move goals to their appropriate quarter section in the Goals project.

**Why annual planning matters**: It creates the scaffolding for everything below it. Your quarterly goals sit inside annual goals. Your weekly Big 3 ladder up to quarterly goals. Your daily Big 3 ladder up to weekly. Without annual clarity, the whole system becomes reactive.

---

## Goal Management

### Achievement Goals

Achievement goals are one-time accomplishments with a clear finish line.

**How to create:**

1. Create a task in the Goals project > appropriate quarter section.
2. Title is the goal statement (SMARTER format).
3. Set due date to last day of quarter.
4. Apply labels: `@quarterly_big3`, `@achievement`, and the domain label.
5. Add sub-tasks:
   - Key Motivations (why this matters)
   - Next Steps (first 3-5 actions)
   - Milestones (if multi-week project)
   - Success Metrics (how you'll know it's done)
   - Celebration Plan (how you'll mark the finish)

**Example achievement goal:**

Task: "Launch product dashboard for Q2 release by June 15"
- Labels: `@quarterly_big3`, `@achievement`, `@work`
- Subtasks:
  - Key Motivations: Unblock 3 downstream projects, reduce customer support load
  - Next Steps: Wireframe this week, design review by May 15, dev by June 1, QA by June 12
  - Celebration: Team lunch + announce in all-hands + update CEO

**Track progress**: During Weekly Preview, open this goal and check sub-task completion. Comment with progress updates. The parent task's progress bar shows overall completion.

**When complete**: Mark the parent task complete in your Quarterly Preview. Write a brief reflection in comments (what worked, what you'd do differently).

### Habit Goals

Habit goals are recurring behaviors you want to establish. They're tracked via the Todoist Habit Tracker extension.

**How to create:**

1. Create a task in the Goals project > appropriate quarter section.
2. Title states the habit clearly (SMARTER format): "Meditate 10 min every morning for 70 days starting April 15"
3. Set due date to last day of quarter, but also set a deadline (this makes it time-sensitive).
4. Apply labels: `@quarterly_big3`, `@habit`, and the domain label.
5. Add sub-tasks:
   - Start Date: April 15 (specific day)
   - Frequency: Daily
   - Time Trigger: 6:30am (when in your day)
   - Streak Target: 70 days (neurologically, 66-70 days is the habit-formation window)
   - Location/Context: At home, in my bedroom (anchor the habit to a place)
6. Create a corresponding recurring task in the relevant project (see below).

**Create the recurring task**: If the habit is a morning/evening ritual, add it to the Rituals project. If it's standalone (weekly hike, journaling, etc.), create it in the relevant project.

Example: Morning meditation habit
- Create recurring task "Meditation — 10 min" in Rituals > Morning section
- Due string: "every day at 6:30am"
- Label: `@habit`, `@spirit`
- Starting Monday, April 15

The Habit Tracker extension will automatically track this task's completion streak.

**Why 70 days?** Research shows 66-70 days is the neurological sweet spot for habit formation. After 70 consecutive completions, the behavior becomes automatic. Your brain stops treating it as optional.

**Track progress**: Open the goal task weekly during your Weekly Preview. Check the linked recurring task's streak in Habit Tracker. If you miss a day, restart at 1 (the streak resets). The goal is to hit 70 days in 13 weeks.

**When complete**: Mark the parent goal complete at end of quarter. Write reflection: Did the habit stick? If yes, when do you want to restart it? If no, what blocked you?

---

## The Ideal Week

The Ideal Week is a template for how you want your time to flow. It's not a detailed schedule (down to the minute). It's a pattern of work and rest rhythms.

**Concept**: Divide your week into three activity types:

- **Front Stage** (Deliverable work) — Your actual job, the work that pays or fulfills your core purpose. Client work, product creation, teaching, building.
- **Back Stage** (Prep and admin) — Meetings, email, planning, administrative work, learning, setup work. Necessary but not your primary focus.
- **Off Stage** (Rest and recovery) — Evenings, weekends, vacation. Complete disconnection from work.

**Design your Ideal Week:**

Open the Reference project > Ideal Week section. The template task is there.

Create a sketch (or table) of your ideal week:

```
Monday:     Front Stage (client meetings, deep work)
Tuesday:    Front Stage (deep work block, then back stage)
Wednesday:  Front Stage (project work)
Thursday:   Back Stage morning (admin, email), Front Stage afternoon
Friday:     Front Stage (client deliverables), Back Stage (week wrap-up)

Saturday:   Off Stage (family time, rest)
Sunday:     Off Stage morning, then Weekly Preview 4pm
```

The point is not to rigidly follow a schedule. The point is to:
1. Clarify what "good week" looks like for you
2. Identify where front/back/off-stage time should land
3. Protect off-stage time (it's often sacrificed first)
4. During Weekly Preview, compare your actual week to your ideal week — what shifted? Why?

**Use it**: During Quarterly Preview and Weekly Preview, reference your Ideal Week. It's a reality check for whether you're honoring the rhythm you designed.

---

## Delegation

Delegation is moving work from your plate to someone else's. The Full Focus System tracks delegation in four ways.

### Five Delegation Levels

Different tasks require different levels of decision-making from the person you're delegating to:

1. **Execute exactly** (L1) — "Do exactly this, no improvisation." (cleaning the house, following a checklist)
2. **Research + report** (L2) — "Research this and report back what you find." (find 3 vendors, compare, tell me)
3. **Problem-solve together** (L3) — "Let's work on this together." (brainstorm, make decisions as a pair)
4. **Decide + execute + update** (L4) — "This is your project now; update me weekly." (full ownership with reporting)
5. **Full ownership** (L5) — "This is yours; tell me when it's done." (hire and manage a function, lead a team)

Clearer delegation = better outcomes and less follow-up.

### In Todoist:

1. Create the task normally.
2. Apply the `@delegated` label.
3. In the task description, add:
   - **Person**: Who you're delegating to
   - **Delegation level**: L1-L5
   - **Due date**: When you expect it back (if L1-L3) or when you want an update (if L4-L5)
   - **Context**: Why you're delegating it, any constraints

Example task:
```
Title: Research Q2 cloud platforms
Labels: @delegated
Description:
  Assigned to: Sarah (team)
  Level: L2 (Research + report)
  Due: April 30
  Context: We need to decide between AWS, GCP, Azure by May 1. 
           Please compare cost, performance, and learning curve.
           Create a 1-page summary and we'll decide together.
```

4. Add the task to the relevant project (Someday/Maybe if it's not urgent, or Projects if it's active work).
5. During Workday Startup and Weekly Preview, check the "Delegated" filter. Follow up if due date is approaching.
6. When the person completes it, mark the task done. Update task status and celebrate the completion.

### Waiting

When you're blocked waiting for someone else, use the `@waiting` label.

Examples:
- Waiting for approval from your manager
- Waiting for client feedback on a proposal
- Waiting for a team member's input before you can proceed
- Waiting for an external vendor's quote

Apply `@waiting` to mark it as blocked. During Workday Startup and Weekly Preview, open the "Waiting On" filter. If it's been >1 week, send a friendly reminder.

---

## Energy Management

Energy is your most finite resource. Time is somewhat flexible. Energy is not.

### Energy Labels

Tag tasks with one of three energy labels:

- **`@deep_work`** — Requires 90+ min of focused, uninterrupted time. Creative work, complex thinking, problem-solving, important communication. Usually best in morning or early afternoon.
- **`@shallow`** — Can be done in fragments or between meetings. Email, admin, routine tasks, logistics. Can be interrupted.
- **`@quick_win`** — Under 5 minutes. Momentum builders. Check off one of these between meetings to maintain energy.

### Energy Management Strategy

1. **Identify your peak energy window** — When are you most mentally sharp? (Usually 8am-12pm, but varies by person.)
2. **Batch deep work** in peak hours — This is where your Big 3 live, ideally.
3. **Use shallow work** as transition blocks — Between meetings, use shallow work to prepare for the next focus block.
4. **Use quick wins** as momentum — After a long focus block, knock out 2-3 quick wins to feel productive.
5. **Plan rejuvenation** weekly — Add 3 activities to your Rejuvenation section during Weekly Preview.

### Rejuvenation Activities

Energy depletes. Without intentional rejuvenation, you'll burn out. During Weekly Preview (Step 5), add three activities that refill your energy:

Examples:
- Lunch outdoors
- Coffee with a friend
- 20-min walk
- Hobby time
- Nap
- Exercise class
- Time with family
- Creative project

These are non-negotiable. Schedule them like client meetings. If your week is too full for rejuvenation, your week is too full. Cut something else.

---

## Tips and Tricks

### Quick Add Syntax

Todoist's quick add parser understands natural language. Use these shortcuts to add tasks fast:

```
/Q to open quick add anywhere

Write task content, then add:
  @label_name — adds a label (e.g., "Write report @work" tags the work domain)
  #Project — assigns to a project (e.g., "#Goals" puts it in the Goals project)
  p1 or p2 — sets priority (e.g., "urgent task p1" is highest priority)
  today, tomorrow, next Monday — sets due date naturally (e.g., "call mom tomorrow")
  every day at 6am — creates recurring (e.g., "meditation every day at 6am")

Example:
  "Finish proposal draft tomorrow p1 #Projects @work @deep_work"
  Creates: Task due tomorrow, priority 1, in Projects project, work domain, deep focus needed
```

### Keyboard Shortcuts

Master these shortcuts for speed:

```
Q — Open quick add from anywhere
⌘+K (Mac) or Ctrl+K (Windows) — Search tasks and filters
⌘+F (Mac) or Ctrl+F (Windows) — Find within current project
G then T — Go to Today (all tasks due today)
Shift+← — Collapse/expand sections
↑/↓ — Navigate between tasks
```

### Mobile Capture

Todoist's mobile app is fast:
- **Ramble** (voice capture) — Hold mic button, speak task, release. NLP converts speech to task.
- **Camera** — Photograph a whiteboard or notes, OCR extracts text.
- **Email forwarding** — Forward emails to your Todoist inbox project address (found in Settings > Email Integration).

### Email Forwarding

Set up project-specific email addresses in Todoist Settings > Integrations > Email:

- Forward work emails to your "Work" or "Projects" project address
- Forward personal emails to "Someday/Maybe"
- Forward receipts to "Money" project

Emails become tasks automatically, dated when received.

---

## Building System Habits

The system itself must become a habit. Four meta-habits drive adoption:

### 1. Morning Ritual Consistency (70 days)

**Habit**: Complete all Morning Ritual items every day.  
**Duration**: 15-30 minutes.  
**Target**: 70 consecutive days.  
**After 70 days**: The ritual is neurologically baked in. It becomes impossible to skip.

The Habit Tracker extension tracks this automatically via the recurring "Complete all Morning Ritual items" task.

### 2. Daily Big 3 Setting (Daily, Weekdays)

**Habit**: Set your Daily Big 3 during Workday Startup before 9am.  
**Duration**: 5 minutes.  
**Target**: Every weekday, no skips.  
**Why**: Without this, your day becomes reactive. With it, you lead your day.

The Habit Tracker extension tracks the recurring "Set Daily Big 3 before 9am" task.

### 3. Weekly Preview Completion (13 weeks)

**Habit**: Complete the full 7-step Weekly Preview every Sunday at 4pm.  
**Duration**: 30 minutes.  
**Target**: 13 consecutive weeks (one full quarter) without skipping.  
**After 13 weeks**: You'll have completed 13 weekly reflections. The pattern of what works and what doesn't becomes crystal clear. Your next Quarterly Preview will be much stronger.

The Habit Tracker extension tracks the recurring "Complete Weekly Preview" task.

### 4. Quarterly Preview Completion (4 per year)

**Habit**: Complete the full 5-step Quarterly Preview at the start of each quarter.  
**Duration**: 2 hours.  
**Target**: All 4 per year (Q1, Q2, Q3, Q4), on schedule.  
**Why**: This is where you course-correct at scale. One missed Quarterly Preview and your whole quarter drifts.

Track this manually: mark the quarterly task complete at end of preview.

### Building Habits Sequentially

Don't try to adopt all four at once. Sequence them:

**Week 1-2**: Establish morning ritual. Do nothing else.  
**Week 3-4**: Morning ritual + daily Big 3 setting.  
**Week 5+**: All four rituals (morning, startup, shutdown, evening) + daily Big 3.  
**Week 8-9**: Add Weekly Preview (you'll be ready after 7-8 weeks of consistent daily work).  
**Week 13**: Complete first Quarterly Preview.

This is the adoption roadmap. Some people faster, some slower. Adjust to your pace.

### Streak Tracking

The Habit Tracker extension shows your consecutive-day streaks for each recurring task:

- Green line = consecutive days completed
- Red line = broken streak
- Goal: Get to 70 days (habit formation), then maintain it

If you miss a day, the streak resets to 1. This is why protecting ritual time is important. One missed morning ritual and your streak resets.

---

## The System in Motion: An Example Day

Let's walk through a real day using the Full Focus System.

**6:00 AM: Morning Ritual**
- Open "Morning Ritual" filter
- Hydrate (12 oz water)
- Spiritual practice (5-min meditation)
- Journal (write yesterday's win and what matters today)
- Exercise (20-min walk)
- Review planner (scan calendar, open Todoist)
- Complete all tasks in Morning Ritual section
- Duration: 30 minutes

**8:30 AM: Workday Startup**
- Open "Workday Startup" filter
- Set Daily Big 3: Scan Inbox and Projects, find three most important tasks, apply `@big3` label
- Preview calendar: Scan Google Calendar for meetings and focus time windows
- Process Inbox to zero: Triage every item (do/schedule/delegate/someday/delete)
- Open "Daily Big 3" filter — these are now your focus for the day
- Duration: 30 minutes

**9:00 AM - 12:00 PM: Deep Work Block**
- Work "Daily Big 3" filter first
- All three big 3 tasks are labeled `@deep_work` (requires focus)
- No meetings (blocked time on calendar)
- Close email, phone, Slack
- Focus on highest-leverage work
- Duration: 3 hours

**12:00 PM: Lunch + Energy Reset**
- Step away from desk
- Walk, eat, recharge

**1:00 PM - 3:00 PM: Mixed Work + Meetings**
- Open "Today All" filter
- Handle shallow work (email, admin) in 30-min batches between meetings
- Use "Quick Wins" filter for momentum between meetings
- Add new tasks to Inbox via quick add (Q shortcut)

**5:30 PM: Workday Shutdown**
- Open "Workday Shutdown" filter
- Close all tabs and documents
- Capture loose ends to Inbox
- Review "Weekly Big 3" filter — check weekly progress
- Identify candidates for tomorrow's Daily Big 3
- Duration: 30 minutes

**9:00 PM: Evening Ritual**
- Open "Evening Ritual" filter
- Devices to charging station
- Read for 20 minutes (novel)
- Write Daily Win in task comment ("Completed client proposal draft, got positive feedback")
- Prep for tomorrow (lay out clothes)
- Duration: 30 minutes

**Repeat daily Monday-Friday.**

**Sunday 4:00 PM: Weekly Preview**
- 30 minutes
- 7-step process (covered above)
- Sets up the next week

**Next Quarter: Quarterly Preview**
- 2 hours
- 5-step process (covered above)
- Sets up the next quarter

---

## System Troubleshooting

**I keep skipping Morning Ritual.**

The morning ritual is hardest to establish. Start smaller:
- Week 1: Just hydration + 5-min meditation (10 minutes total)
- Week 2: Add journal (add 5 minutes)
- Week 3: Add exercise (add 20 minutes)
- Week 4: Add planner review (add 5 minutes)

Build it gradually. Consistency beats perfection.

**My Daily Big 3 never finish.**

You're probably setting them too ambitious or wrong. Try:
- Set only 2 Big 3 instead of 3 (same urgency, smaller scope)
- Make sure each Big 3 is completable in one day
- Don't count ritual completion as a Big 3 (rituals are non-negotiable, separate)
- Check energy — if all 3 are `@deep_work`, you might be overscoped

**I skip the Weekly Preview.**

Schedule it like a client meeting. Sunday 4pm. On calendar. Blocking. Treat it as non-negotiable as a doctor appointment. If you skip it, you've lost visibility into your whole week. After 13 skips, your quarter is invisible.

**I'm overwhelmed by 20 labels.**

You don't need all of them immediately. Start with:
- One domain label (your focus domain for the quarter)
- `@big3` (for daily Big 3)
- `@weekly_big3` (for weekly Big 3)
- `@delegated` (if you delegate)
- `@deep_work` (if you value focus time)

Add the rest gradually as you need them.

**Filters are confusing.**

Filters are just saved searches. You don't need to understand filter syntax. Just know which filter to open for each ritual:
- Morning: open "Morning Ritual" filter
- Workday Startup: open "Workday Startup" filter
- Shutdown: open "Workday Shutdown" filter
- Evening: open "Evening Ritual" filter
- Weekly Preview: open "Weekly Preview" recurring tasks
- Weekly planning: open "Weekly Big 3" filter

The filters are pre-built. Just use them.

**I'm creating too many goals.**

Quarterly Big 3 means 3, max. If you have 5 goals, you have 0 goals (you're just busy). Pick 3 and say no to the rest. 

The same with weekly and daily. Three is the maximum. Less is more.

---

## Next Steps

You're now ready to use the Full Focus System inside Todoist.

1. **Complete your onboarding** — Start with the "Full Focus Onboarding" project. Walk through the four sections (Getting Started, Quarterly Preview Guide, Weekly Preview Guide, Daily Workflow Guide).

2. **Take the LifeScore Assessment** — Go to assessments.fullfocus.co/lifescore. Identify which domains need goal attention in Q2.

3. **Set your Quarterly Big 3** — Schedule 2 hours this weekend for your Quarterly Preview. Create 2-3 goals in SMARTER format.

4. **Establish Morning Ritual** — Start small (10 minutes). Build from there. Target 70 consecutive days.

5. **Do your first weekly preview** — This Sunday at 4pm. All 7 steps.

6. **Let the system prove itself** — One full quarter of consistent practice (13 weekly previews) and you'll see the system's power. Until then, trust the process.

The Full Focus System is not a productivity hack. It's an operating system for a deliberate life. Every ritual, every review, every goal is in service of one thing: building a life that actually reflects what matters to you.

Good luck.
