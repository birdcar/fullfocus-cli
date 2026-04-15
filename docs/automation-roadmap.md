# Full Focus Automation Roadmap

This document describes future automation opportunities for the Full Focus System in Todoist. Each workflow is designed to be implemented independently with sufficient detail to guide implementation without re-reading the ideation artifacts.

The roadmap is organized by platform (n8n for scheduled/logic automation, Cloudflare Workers for event-driven/webhook automation) and prioritized by business value and implementation effort.

---

## Current State: What's Automated vs. Manual

### CLI Tool Automation (Implemented)

The fullfocus CLI tool handles:
- **Weekly Reset** (`fullfocus weekly reset`) — Clears stale labels from last week, prepares sections for new weekly tasks
- **Quarterly Setup** (`fullfocus quarterly setup`) — Creates new quarter section in Goals project, archives previous quarter, generates onboarding reminders
- **Review Generation** (`fullfocus review --period weekly|quarterly`) — Generates markdown summaries of weekly/quarterly progress from task completion and comments
- **Template Instantiation** (`fullfocus template`) — Copies the Reference > Ideal Week template to create new weekly planning documents
- **System Status** (`fullfocus status`) — Reports current Big 3 counts, active goals, ritual completion rates

### Manual Processes Remaining

The following still require human action and are candidates for automation:

1. **Daily Big 3 selection** — User manually chooses top 3 tasks during Workday Startup each day
2. **Ritual completion** — User manually completes ritual checklist items (Morning, Startup, Shutdown, Evening)
3. **Goal progress updates** — User manually comments on goals with progress during Weekly Review
4. **Weekly task archival** — Leftover weekly Big 3 items from last week accumulate if not cleaned up
5. **Quarterly goal rotation** — Manually moving goals between quarters, updating section names
6. **Weekly review reminders** — No escalation if Sunday 4pm Weekly Preview is skipped
7. **Streak break alerts** — No notification if a habit task goes overdue (streak silently breaks)
8. **Weekly summary distribution** — Review summary exists but isn't emailed; user must check manually
9. **Habit goal recurring task creation** — User must manually create recurring tasks for habit goals
10. **Delegation follow-up** — Delegated tasks past their due date don't trigger reminders
11. **Calendar sync failures** — No notification if Google Calendar sync breaks
12. **Email-to-task routing** — All email-to-task captures land in Inbox with no smart categorization

---

## n8n Workflows

n8n is a visual workflow automation platform with native Todoist integration. These six workflows handle time-based and logic-based automation, scheduled via cron or triggered by webhook events.

### 1. Weekly Task Archival

**Status**: Recommended first implementation  
**Priority**: High  
**Effort**: Small (1-2 hours)  
**Value**: Prevents stale weekly Big 3 tasks from accumulating; maintains clean project state

#### Trigger
Cron: Sunday 11:00 PM (after Weekly Preview is typically done)

#### What It Does

At the end of each week, this workflow:
1. Queries all incomplete tasks with the `@weekly_big3` label
2. For each incomplete task older than 8 days (last week's tasks):
   - If task is in the current week's section: reschedule to Someday/Maybe with note "Deferred from [date]"
   - If task is an old task: archive (mark complete) with comment "Auto-archived, incomplete"
3. Removes the `@weekly_big3` label from all tasks (to avoid label carry-over)
4. Logs completion count and timestamped summary to n8n execution history

#### Todoist API Calls Needed

```
GET /tasks?label=weekly_big3
  Returns: all tasks with @weekly_big3 label

PUT /tasks/{task_id}
  Updates task (reschedule, add comment, remove label)

POST /tasks/{task_id}/close
  Marks task complete (archive)
```

#### n8n Node Flow

```
Cron trigger (Sunday 11pm)
  ↓
Todoist Get Tasks node
  Query: @weekly_big3 AND (overdue OR due before:-7 days)
  ↓
Array iteration node
  For each task in result
  ↓
JavaScript node (date logic)
  If created > 8 days ago:
    output = "archive"
  Else:
    output = "defer"
  ↓
Switch node
  Case "archive" → POST close task
  Case "defer" → PUT reschedule to 2 weeks out, remove @weekly_big3 label
  ↓
Todoist Update Task node (archive path)
  POST /tasks/{id}/close
  ↓
Todoist Update Task node (defer path)
  PUT /tasks/{id}
    - due_date: 14 days from now
    - labels: remove weekly_big3
    - description: append "Deferred: [original due date]"
  ↓
Slack notification (optional)
  Message: "Weekly archival complete. X tasks archived, Y deferred."
```

#### Implementation Notes

- This workflow assumes weekly Big 3 are reviewed on Sunday afternoon. Run after review is likely complete (11pm to be safe).
- Tasks deferred to Someday/Maybe should have a comment explaining why (e.g., "Incomplete, deferred to next month").
- For habit goals, don't auto-archive; recurring tasks should be separate (see Quarterly Goal Rotation workflow).
- Test on a non-live week first to verify reschedule logic.

---

### 2. Quarterly Goal Rotation

**Priority**: High  
**Effort**: Medium (2-3 hours)  
**Value**: Automates quarter-end cleanup and Q-start setup; prevents manual section management

#### Trigger
Cron: 1st day of each quarter (Feb 1, May 1, Aug 1, Nov 1) at 6:00 AM

#### What It Does

When a new quarter begins, this workflow:
1. Archives the previous quarter's goal section (move all tasks to a read-only archive)
2. Creates a new quarter section in the Goals project if it doesn't exist
3. Moves any goals labeled `@quarterly_big3` from "Annual Overview" to the current quarter section
4. Updates all new quarter goals' due dates to last day of quarter
5. Sends a notification summarizing what rotated

#### Todoist API Calls Needed

```
GET /projects/GOALS_PROJECT_ID/sections
  Returns: all sections in Goals project

POST /sections
  Creates new quarter section

GET /tasks?project=GOALS_PROJECT_ID&label=quarterly_big3
  Returns: all quarterly big 3 goals

PUT /tasks/{task_id}
  Updates task: move to section, update due_date

PUT /sections/{section_id}
  Archives section (move to end)
```

#### Determining Current Quarter

The workflow needs to know which quarter to create:

```javascript
const now = new Date();
const month = now.getMonth() + 1; // 1-12

let quarter, year = now.getFullYear();
if (month >= 2 && month <= 4) {
  quarter = "Q1 2026 (Feb-Apr)"; // Feb 1
} else if (month >= 5 && month <= 7) {
  quarter = "Q2 2026 (May-Jul)"; // May 1
} else if (month >= 8 && month <= 10) {
  quarter = "Q3 2026 (Aug-Oct)"; // Aug 1
} else {
  quarter = "Q4 2026 (Nov-Jan)"; // Nov 1, but year is next
}

// For Q4, adjust year
if (month >= 11) {
  year = now.getFullYear() + 1;
}

const quarterName = `Q${quarter} (${startMonth}-${endMonth})`;
```

#### n8n Node Flow

```
Cron trigger (1st of month at 6am)
  ↓
JavaScript node (determine current quarter)
  Output: quarterName, lastDayOfQuarter date
  ↓
Todoist Get Sections node
  Project: Goals
  ↓
Conditional node
  If section for currentQuarter exists:
    → Skip to "Move goals"
  Else:
    → Create section
  ↓
Todoist Create Section node
  Project: Goals
  Name: [quarterName]
  ↓
Todoist Get Tasks node
  Query: @quarterly_big3
  ↓
Array iteration node
  For each task
  ↓
Todoist Update Task node
  - Section: move to [quarterName] section
  - Due date: set to lastDayOfQuarter
  ↓
Todoist Update Section node (archive previous quarter)
  Move "Q1 2026" section to end of list (visually archives it)
  ↓
Slack/Discord notification
  Message: "Q2 2026 started. 3 goals rotated to new quarter. Q1 archived."
```

#### Implementation Notes

- The workflow should run on the 1st of Feb, May, Aug, and Nov only (use Cron OR conditions).
- Previous quarter's section should be moved to the end of the section list (visual "archival") not deleted.
- All goals in the new quarter should have due_date set to the last day of that quarter (June 30 for Q2, etc.).
- Habit goals that span multiple quarters should be duplicated to the new quarter (optional enhancement).
- Consider archiving old quarterly big 3 labels at quarter start (remove from goals that completed).

---

### 3. Daily Ritual Reminder Escalation

**Priority**: Medium  
**Effort**: Small (1-2 hours)  
**Value**: Supports habit formation by ensuring rituals aren't forgotten

#### Trigger
Todoist Webhook: Task becomes overdue

#### What It Does

When any ritual task (from the Rituals project) becomes overdue:
1. Check the time: is it past the task's scheduled time?
2. If overdue by <30 min: send a gentle "gentle reminder" notification to Slack/Discord/email
3. If overdue by 30-60 min: send a "check in" reminder (more urgent tone)
4. If overdue by >60 min: send an "urgent" notification with a summary of which rituals are broken

Escalation helps identify broken rituals quickly so you can restart them (especially habit formation in early weeks).

#### Todoist Webhook Payload

Todoist sends:
```json
{
  "event_type": "task_overdue",
  "task": {
    "id": "...",
    "name": "Morning Ritual: Meditation",
    "project_id": "...",
    "section_id": "...",
    "due": { "datetime": "...", "string": "every day at 6:00am" },
    "labels": ["ritual"]
  }
}
```

#### n8n Node Flow

```
Todoist Webhook trigger
  Event: task overdue (filter to #Rituals project only)
  ↓
Conditional node
  If task is in Rituals project:
    → Continue
  Else:
    → Exit (not a ritual)
  ↓
JavaScript node (calculate overdue duration)
  due_time = parse task.due.datetime
  now = current time
  minutesOverdue = (now - due_time) / 60000
  ↓
Switch node
  Case minutesOverdue < 30:
    output = "gentle"
  Case minutesOverdue < 60:
    output = "check_in"
  Case minutesOverdue >= 60:
    output = "urgent"
  ↓
Slack/Discord message node (choose branch based on urgency)
  If gentle:
    Message: "Gentle reminder: [task name] is starting. A few min to spare?"
  If check_in:
    Message: "Check in: [task name] is 30 min overdue. Quick recovery?"
  If urgent:
    Message: "⚠️ Ritual at risk: [task name] is 90+ min overdue. Habit streak endangered."
  ↓
Optional: Add "recovery task" to Inbox
  If urgent escalation, create a task "Recovery: [ritual name]" with due=today
```

#### Implementation Notes

- Only trigger for tasks in the Rituals project (filter in webhook setup).
- Escalation is psychological: early reminders are gentle, late ones are urgent (creates accountability).
- Consider muting this automation on weekends (ritual times are flexible on Sat/Sun).
- The "recovery task" is optional but useful for habit formation (helps you restart a broken streak).
- Store the last escalation timestamp to avoid duplicate messages (n8n state or external KV store).

---

### 4. Weekly Review Summary Email

**Priority**: Medium  
**Effort**: Small (1.5-2 hours)  
**Value**: Provides accountability and visibility into weekly progress without manual work

#### Trigger
Cron: Monday 8:00 AM (the day after Weekly Preview, so context is fresh)

#### What It Does

Every Monday morning, this workflow:
1. Queries tasks completed in the past 7 days
2. Counts completions by domain (body, work, family, etc.)
3. Retrieves last week's Weekly Big 3 and their completion status
4. Generates an HTML email summary showing:
   - Week's wins (manual wins are in the Weekly Preview checklist task comments)
   - Task completion rate by domain
   - Big 3 completion status
   - Any overdue/incomplete items from last week
   - Streak status for habit goals
5. Sends to user's email address

#### Todoist API Calls Needed

```
GET /tasks?completed=true&updated_after=-7 days
  Returns: all tasks completed in last 7 days

GET /tasks?label=weekly_big3
  Returns: this week's Big 3 (to show last week's)

GET /tasks?label=habit
  Returns: habit goals with completion info
```

#### n8n Node Flow

```
Cron trigger (Monday 8am)
  ↓
Todoist Get Tasks node (completed)
  Query: updated after 7 days ago AND completed=true
  ↓
JavaScript node (aggregate by domain)
  For each completed task:
    if has @body label: domainCounts.body++
    if has @mind label: domainCounts.mind++
    ... (all 9 domains)
  
  domainBreakdown = {
    body: { count: 8, percentage: 20% },
    mind: { count: 5, percentage: 12% },
    ...
  }
  ↓
Todoist Get Tasks node (weekly big 3)
  Query: @weekly_big3
  Filter to actual last week (check created date or due date)
  ↓
JavaScript node (build summary)
  lastWeekBig3 = [
    { name: "Task 1", completed: true },
    { name: "Task 2", completed: false },
    { name: "Task 3", completed: true }
  ]
  
  HTML = `
    <h2>Weekly Review: [Date Range]</h2>
    <p>Tasks Completed: [count]/[total] (X%)</p>
    <h3>By Domain:</h3>
    [table with domain breakdowns]
    <h3>Big 3 Completion:</h3>
    [list with checkmarks]
    <h3>Streaks:</h3>
    [habit goal status]
  `
  ↓
Email node (send markdown/HTML)
  To: user@email.com
  Subject: Weekly Review: [Date] — [completionRate]%
  Body: [HTML above]
  ↓
Slack/Discord notification (optional backup)
  If email fails: post summary to Slack instead
```

#### Example Email Template

```
Subject: Weekly Review 📊 Apr 7-13 — 78% complete

---

This Week's Summary

Tasks Completed: 45 of 58 (78%)

By Life Domain:
  Work:      18 tasks
  Body:      8 tasks
  Family:    6 tasks
  Community: 5 tasks
  Mind:      4 tasks
  Hobbies:   3 tasks
  Money:     1 task
  Spirit:    0 tasks
  Love:      0 tasks

Big 3 Completion:
  ✓ Finish Q2 project proposal draft
  ✓ Schedule family dinner and plan menu
  ○ Resolve supplier conflict on Project X (incomplete)

Habit Streak Status:
  🔥 Morning Ritual: 23 days
  🔥 Meditation: 18 days
  ⚠️ Exercise 3x/week: 1 day (missed Thursday)

Next Week's Focus:
  Your Q2 Big 3 are being ramped up this week.
  Protect deep work time on Tuesday and Wednesday for proposal refinement.

---

Questions? Open Todoist and check your "Weekly Big 3" filter for details.
```

#### Implementation Notes

- This is a morale-boosting email. Celebrate completions, don't judge incompletions.
- Include streak data if the Habit Tracker extension exposes it via API (may require custom query).
- Send at 8am Monday so you see results before the week gets hectic.
- Optional: Make the email interactive (include links to open Todoist filters).
- Store email history for quarterly trends (e.g., "Your completion rate improved from 65% in Q1 to 78% in Q2").

---

### 5. Streak Break Alert

**Priority**: Low  
**Effort**: Medium (2-3 hours)  
**Value**: Prevents silent habit streak breaks; provides early intervention

#### Trigger
Todoist Webhook: Habit goal task becomes overdue by >2 hours

#### What It Does

When any habit goal's recurring task (created during Quarterly Preview) becomes overdue:
1. Check: is this a habit task? (label = `@habit`)
2. Query n8n state to find the current streak count for this task
3. If streak is >50 days (significant progress), send an urgent alert
4. Alert includes: current streak count, what's at risk, recovery instructions
5. Offer a one-click "recover" button that completes the task and restarts the count

This is psychological: after investing 50+ days in a habit, you're more likely to recover from a single miss if alerted early.

#### Todoist Webhook + n8n State

Todoist doesn't expose Habit Tracker data via API, so this workflow must maintain its own streak count:

```
n8n state storage:
  {
    "task_12345": { 
      "current_streak": 52,
      "start_date": "2026-04-15",
      "total_completed": 52
    }
  }
```

When a habit task completes (webhook: task completed):
- Increment current_streak
- Store in n8n state

When a habit task becomes overdue (webhook: task overdue):
- Check n8n state for current_streak
- If streak > 50: send alert
- If streak > 0: preserve count (user might complete it retroactively)

#### n8n Node Flow

```
Todoist Webhook trigger
  Event: task overdue
  ↓
Conditional node
  If task is in Rituals project AND has @habit label:
    → Continue
  Else:
    → Exit
  ↓
n8n State node (read)
  Key: task_{task_id}
  Output: current_streak
  ↓
Conditional node
  If current_streak > 50:
    → Send urgent alert
  If current_streak > 20:
    → Send regular alert
  If current_streak > 0:
    → Send gentle reminder
  Else:
    → Exit (just starting, no streak yet)
  ↓
Slack/Discord message node
  If urgent (>50 days):
    Message: "🔥 STREAK AT RISK: Your '[Habit]' streak is [count] days and counting. 
              You're overdue by 2+ hours. Complete it now to keep the streak alive. 
              [Button: Mark Complete]"
  If regular (>20 days):
    Message: "⏰ Your '[Habit]' streak is [count] days. You're running late. 
              Can you squeeze it in?"
  If gentle (>0 days):
    Message: "📌 Quick check: Your '[Habit]' is overdue. Still want to do it today?"
  ↓
Optional: Create recovery task in Inbox
  Task: "Recover habit: [habit name] — [streak] day streak at risk"
  Due: today at 5pm
```

#### Implementation Notes

- Habit Tracker extension tracks streaks on the client side; you must replicate this in n8n state for alerts to work.
- Alternative: Query Todoist to see if the task was completed today (via task.completed timestamp), and assume it needs a streak reset if not.
- Consider adding a one-click "Mark Complete" button in Slack that posts back to a Cloudflare Worker webhook (requires Workers setup).
- Test with a dummy habit task first (don't risk a real streak during testing).
- Store streak history (n8n state or external DB) so you can query historical streaks for yearly review.

---

### 6. Email-to-Task Smart Routing

**Priority**: Low  
**Effort**: Medium (2-3 hours)  
**Value**: Converts emails to tasks with auto-applied labels and project assignments; reduces manual capture friction

#### Trigger
New email received at Todoist project address (IMAP webhook or Zapier trigger)

#### What It Does

When an email arrives at your Todoist inbox address (or a project-specific address):
1. Parse email content (sender, subject, body)
2. Apply heuristic rules to classify the email:
   - If from "boss@company.com" → assign to #Projects, priority p1
   - If contains "invoice" or "receipt" → assign to #Money project, label @money
   - If contains "family" → assign to #Someday/Maybe (low urgency), label @family
   - If from "friend@email.com" → assign to #Inbox, label @community
3. Extract action items from subject and body (NLP)
4. Create task with subject as title, body as description
5. Auto-assign appropriate labels and priority

This turns email capture into smarter task routing without manual categorization.

#### Email Parsing Heuristics

```
Rules engine:
  
  Rule: Sender check
    If from:.boss@company.com → priority=p1, project=Projects
    If from:.manager@ → priority=p2, project=Projects
    If from:.finance@company.com → project=Money, label=@money
  
  Rule: Subject keyword scan
    If subject contains "invoice|bill|receipt|payment" → project=Money, label=@money
    If subject contains "meeting|call|schedule" → project=Projects, priority=p2
    If subject contains "family|mom|dad|sibling" → label=@family, project=Someday/Maybe
    If subject contains "birthday|holiday|dinner" → label=@family
    If subject contains "idea|todo|reminder" → project=Inbox (default)
  
  Rule: Body action keyword extraction
    Scan body for: "can you", "please", "deadline", "urgent", "ASAP"
    If found → priority=p1 or p2
    If deadline mentioned → extract due date from context
  
  Rule: Default
    If no rules match → project=Inbox, priority=p4, label=none
```

#### n8n Node Flow

```
Email trigger (IMAP or Zapier)
  Input: email object
  {
    from: "boss@company.com",
    subject: "Project X: Client feedback",
    body: "Great work on the proposal. Can you incorporate feedback by EOD tomorrow?"
  }
  ↓
JavaScript node (parse email)
  Extract:
    sender = from address
    subject = subject line (will be task title)
    body = body text (will be task description)
    keywords = scan body for action words
  ↓
Switch node (apply classification rules)
  Case "from boss":
    output = { project: "Projects", priority: "p1", labels: [] }
  Case "invoice/receipt":
    output = { project: "Money", priority: "p4", labels: ["money"] }
  Case "family mention":
    output = { project: "Someday/Maybe", priority: "p4", labels: ["family"] }
  Case "friend":
    output = { project: "Inbox", priority: "p4", labels: ["community"] }
  Case default:
    output = { project: "Inbox", priority: "p4", labels: [] }
  ↓
JavaScript node (extract action and due date)
  If body contains "EOD tomorrow":
    due_date = tomorrow
  If body contains "by Friday":
    due_date = Friday
  If body contains "ASAP" or "urgent":
    priority = upgrade to p1/p2
  ↓
Todoist Create Task node
  Title: [subject]
  Description: [body] + "\n\nFrom: [sender]"
  Project: [from rules]
  Priority: [from rules, adjusted]
  Due: [extracted date or none]
  Labels: [from rules]
  ↓
Slack notification (optional)
  Message: "Email → Task: '[subject]' added to #[Project] as p[priority]"
```

#### Example Transformations

```
Email 1:
  From: manager@company.com
  Subject: "Quarterly planning doc ready for review"
  Body: "Can you review the Q2 planning doc by tomorrow? Thanks."
  
  → Todoist Task:
    Title: "Review Q2 planning doc"
    Project: Projects
    Priority: p1
    Due: tomorrow
    Description: "[full email body]"

Email 2:
  From: amazon@amazon.com
  Subject: "Your order #12345 receipt"
  Body: "[receipt details]"
  
  → Todoist Task:
    Title: "Amazon order #12345"
    Project: Money
    Priority: p4
    Labels: @money
    Due: none

Email 3:
  From: friend@gmail.com
  Subject: "Coffee next week?"
  Body: "Hey! Want to grab coffee next Thursday around 10am?"
  
  → Todoist Task:
    Title: "Coffee with [friend]"
    Project: Someday/Maybe (no commitment yet) OR Weekly (if marked with @weekly_big3)
    Priority: p3
    Labels: @community
    Due: next Thursday
```

#### Implementation Notes

- Email forwarding setup: In Todoist, get your project-specific email address (Settings > Email > Forwarding).
- Start with simple keyword rules. Add complexity over time as you see patterns.
- Store email metadata in task description so you can trace back to original email if needed.
- Consider filtering spam/marketing emails (don't create tasks for newsletters unless intentional).
- Test with a week of emails before enabling on live account.
- Optional: Create separate email addresses for different projects (e.g., work@todoist, personal@todoist) and route accordingly.

---

## Cloudflare Workers

Cloudflare Workers handle event-driven, low-latency automation. These are serverless functions triggered by webhooks or cron, running at the edge.

### 1. Webhook Router (Foundation)

**Priority**: High  
**Effort**: Medium (2-3 hours)  
**Value**: Central event hub for all Todoist webhook events; required for all other Workers

#### Purpose

This Worker is the single entry point for all Todoist webhook events. It:
1. Receives POST from Todoist (task completed, task created, etc.)
2. Validates HMAC signature (security)
3. Routes events to appropriate handlers
4. Stores event history in KV (for debugging and audit)
5. Queues events for async processing

Other Workers depend on this: the Status Transition Engine subscribes to "task completed" events, Calendar Event Creator subscribes to "task with @deep_work label" events, etc.

#### Architecture

```
         [Todoist Webhook Events]
                  ↓
         [Cloudflare Worker]
              (Router)
                  ↓
          [HMAC Validation]
                  ↓
         [Route by event_type]
                  ↓
         ┌────────┼────────┬─────────┬──────────┐
         ↓        ↓        ↓         ↓          ↓
    Completed   Created   Updated  Moved    Reopened
       Event      Event    Event   Event     Event
         ↓        ↓        ↓         ↓          ↓
    [KV Store] [KV Store] [N/A]  [Queue→  [KV Store]
         ↓        ↓              Status 
    [Streak        ↓            Engine]    
     Tracker]  [Other
                Workers]
```

#### Webhook Payload Structure

Todoist POSTs to your Worker URL with:

```json
{
  "event_id": "abc123",
  "user_id": "12345",
  "event_type": "task:completed",
  "timestamp": "2026-04-15T14:30:00Z",
  "task": {
    "id": "xyz789",
    "name": "Morning Ritual",
    "project_id": "proj1",
    "section_id": "sec1",
    "due": { "date": "2026-04-15", "datetime": "...", "string": "every day at 6:00am" },
    "labels": ["ritual", "habit"],
    "priority": 4,
    "is_completed": true
  }
}
```

#### Cloudflare Worker Code (Pseudocode)

```javascript
// wrangler.toml
[env.production]
vars = { TODOIST_WEBHOOK_SECRET = "..." }
kv_namespaces = [
  { binding = "EVENTS", id = "..." },
  { binding = "STREAKS", id = "..." }
]
queues = [
  { binding = "WEBHOOK_QUEUE", queue = "webhook-events" }
]

---

// src/webhook-router.ts
import { Router } from "itty-router";
import { validateHmac } from "./lib/hmac";
import { routeEvent } from "./lib/router";

const router = Router();

router.post("/webhook", async (request: Request, env: Env) => {
  const body = await request.json();
  const signature = request.headers.get("X-Todoist-Hmac-SHA256");
  
  // HMAC validation
  const isValid = await validateHmac(body, signature, env.TODOIST_WEBHOOK_SECRET);
  if (!isValid) {
    return new Response("Unauthorized", { status: 401 });
  }

  // Store event in KV for audit
  await env.EVENTS.put(
    body.event_id,
    JSON.stringify({
      ...body,
      received_at: new Date().toISOString()
    }),
    { expirationTtl: 86400 * 7 } // 7 days
  );

  // Route to handler based on event_type
  const result = await routeEvent(body, env);

  return new Response(JSON.stringify({
    status: "accepted",
    event_id: body.event_id,
    handled_by: result.handler
  }), { status: 202 });
});

router.all("*", () => new Response("Not Found", { status: 404 }));
export default router;

---

// src/lib/router.ts
export async function routeEvent(event: WebhookEvent, env: Env) {
  switch (event.event_type) {
    case "task:completed":
      return await handleTaskCompleted(event, env);
    case "task:created":
      return await handleTaskCreated(event, env);
    case "task:updated":
      return await handleTaskUpdated(event, env);
    case "task:deleted":
      return await handleTaskDeleted(event, env);
    default:
      return { handler: "none", action: "unknown event type" };
  }
}

async function handleTaskCompleted(event: WebhookEvent, env: Env) {
  // Check if task is a habit (has @habit label)
  if (event.task.labels.includes("habit")) {
    // Increment streak in KV
    const streakKey = `streak:${event.task.id}`;
    const current = await env.STREAKS.get(streakKey);
    const streak = current ? JSON.parse(current) : { count: 0, start: new Date() };
    streak.count += 1;
    streak.last_completed = new Date();
    await env.STREAKS.put(streakKey, JSON.stringify(streak));
  }

  // Queue for downstream processing
  await env.WEBHOOK_QUEUE.send({
    event_id: event.event_id,
    type: "task_completed",
    task_id: event.task.id,
    timestamp: event.timestamp
  });

  return { handler: "task_completed", action: "queued for downstream" };
}
```

#### Implementation Notes

- HMAC validation is critical: verify the webhook actually came from Todoist (use their secret key).
- Store all events in KV for 7+ days so you can audit/replay if needed.
- Queue events for async processing to keep response time <100ms (Worker cold start).
- Each event type (completed, created, updated) may route to different handlers (Status Transition Engine, Calendar Creator, etc.).
- Consider rate limiting: if >100 events/sec, return 429 and have Todoist retry.

---

### 2. Status Transition Engine

**Priority**: Medium  
**Effort**: Large (3-4 hours)  
**Value**: Auto-transitions task states based on conditions; reduces manual task management

#### Purpose

This Worker subscribes to "task completed" events (from Webhook Router) and auto-transitions related tasks:

1. **Goal milestone completion** — If all sub-tasks of a goal are completed, auto-complete the parent goal
2. **Project completion** — If all tasks in a project are completed, mark the project as "done"
3. **Dependent task trigger** — If task A completes, auto-create task B or move task B to "in progress"
4. **Someday/Maybe promotion** — If a task is moved back from Someday/Maybe to active project, set a due date

#### Example Transitions

```
Scenario 1: Goal with milestones
  Goal: "Complete Q2 project by June 30"
    Subtask: Research (completed)
    Subtask: Design (completed)
    Subtask: Development (in progress)
    Subtask: QA (not started)

  When "Development" completes:
    → Workflow recognizes 3 of 4 subtasks complete
    → Auto-updates parent goal with comment: "3/4 milestones complete. QA pending."
    → NO auto-completion yet (4th task still pending)

Scenario 2: All project tasks complete
  Project: "Q2 Planning Sprint"
    Task 1: Create goals (completed)
    Task 2: Allocate budget (completed)
    Task 3: Schedule kickoff (completed)

  When last task completes:
    → Workflow detects all tasks are completed
    → Moves all tasks to "Someday/Maybe" project (archive effect)
    → Marks project itself as complete (visual indicator)

Scenario 3: Dependent tasks
  Task A: "Get client approval on design" (completed)
  Task B: "Start development" (waiting for A)

  When A completes:
    → Workflow finds tasks with "depends on A" metadata
    → Auto-updates B: set due=tomorrow, priority=p1, comment: "Approval received. Ready to start."
```

#### Cloudflare KV Schema

```
kv:task-dependencies
  task:12345 = [
    { depends_on: 67890, action: "create" },
    { depends_on: 67891, action: "promote" }
  ]

kv:milestone-tracking
  project:proj1 = {
    total_tasks: 4,
    total_completed: 3
  }

kv:goal-hierarchy
  task:goal123 = {
    parent: null,
    children: [sub1, sub2, sub3],
    type: "goal"
  }
```

#### Worker Code (Pseudocode)

```javascript
// src/status-transition-engine.ts
export async function handleTaskCompleted(event: WebhookEvent, env: Env) {
  const task = event.task;
  const results = [];

  // Check 1: Is this task a subtask of a goal?
  const parentTask = await getParentTask(task.id, env);
  if (parentTask) {
    const subtasks = await getSubtasks(parentTask.id, env);
    const completed = subtasks.filter(st => st.is_completed).length;
    const progress = `${completed}/${subtasks.length}`;
    
    // Update parent with progress comment
    await todoist.updateTask(parentTask.id, {
      description: parentTask.description + `\n\nProgress: ${progress}`
    });
    
    // If all completed, auto-complete parent
    if (completed === subtasks.length) {
      await todoist.updateTask(parentTask.id, { is_completed: true });
      results.push({ action: "parent_auto_completed", task_id: parentTask.id });
    }
  }

  // Check 2: Are there dependent tasks waiting for this?
  const dependents = await getDependentTasks(task.id, env);
  for (const dep of dependents) {
    await todoist.updateTask(dep.id, {
      due: { date: tomorrow() },
      priority: 2,
      description: dep.description + `\nUnblocked: prerequisite [${task.name}] completed.`
    });
    results.push({ action: "dependent_promoted", task_id: dep.id });
  }

  // Check 3: Is this task in a project? If all tasks complete, archive project.
  const project = await getProject(task.project_id, env);
  if (project) {
    const allTasks = await getProjectTasks(project.id, env);
    const allCompleted = allTasks.every(t => t.is_completed);
    if (allCompleted) {
      // Move all tasks to Someday/Maybe (archive effect)
      for (const t of allTasks) {
        await todoist.updateTask(t.id, { 
          project_id: SOMEDAY_MAYBE_PROJECT_ID,
          due: null // Clear dates when archiving
        });
      }
      results.push({ action: "project_archived", project_id: project.id });
    }
  }

  return { transitions: results, total: results.length };
}

async function getParentTask(task_id: string, env: Env) {
  // Query Todoist API or local cache
  // If task has parent_id metadata, return parent
  // Otherwise, query all tasks and find parent by checking if this is a subtask
}

async function getSubtasks(task_id: string, env: Env) {
  // Query all tasks with this task_id as parent
}
```

#### Implementation Notes

- Dependency tracking requires custom metadata (Todoist supports description fields; could store JSON there).
- Alternative: Use task ordering/sections to infer dependencies (all tasks under "Blocked" section depend on a trigger).
- Be careful with cascading updates: if completing task A auto-completes goal B, which auto-completes project C, you might trigger a chain reaction. Log all actions.
- Test with dummy goals/projects before enabling on live account.
- Consider rate limiting Todoist API calls (API has limits; queue updates and batch them).

---

### 3. Calendar Event Creator

**Priority**: Medium  
**Effort**: Medium (2-3 hours)  
**Value**: Auto-creates Google/Outlook calendar blocks for deep work; integrates task system with calendar

#### Purpose

This Worker subscribes to "task created/updated" events with the `@deep_work` label and duration. When such a task is created or updated with a due date:

1. Extract duration from task (description or custom field)
2. Extract due date from task
3. Create a calendar event on the user's Google Calendar with:
   - Title: "[FOCUS] [Task Name]"
   - Duration: [extracted duration]
   - Time: Default to user's preferred deep work window (e.g., 9-11am)
   - Description: Task ID (to link back to Todoist)
   - Mark as "busy" (so calendar shows no availability)
4. Store calendar event ID in Todoist task (backreference)

This bridges Todoist task management with calendar time blocking, ensuring deep work is actually scheduled.

#### Task Duration Syntax

Todoist supports duration field on tasks. Format: "2h30m", "90m", "1.5h"

Example task:
```
Name: "Write Q2 project proposal"
Labels: @deep_work
Duration: 2h (stored in task.duration field)
Due: Tomorrow
→ Creates calendar event "FOCUS: Write Q2 project proposal" for 2 hours tomorrow at 9am
```

#### Google Calendar API Setup

Requires OAuth2 credentials (Service Account or User OAuth). Store tokens in Cloudflare KV.

```javascript
// Pseudocode for Google Calendar interaction
const { google } = require('googleapis');
const calendar = google.calendar('v3');

const event = {
  summary: `[FOCUS] ${task.name}`,
  description: `Todoist Task ID: ${task.id}\nPriority: p${task.priority}`,
  start: {
    dateTime: calculateEventStart(task.due_date, user.deep_work_start_time),
    timeZone: user.timezone
  },
  end: {
    dateTime: calculateEventEnd(task.due_date, task.duration),
    timeZone: user.timezone
  },
  transparency: "opaque", // Mark as busy
  colorId: "1" // Calendar app color (1 = blue, for deep work)
};

await calendar.events.insert({
  calendarId: 'primary',
  resource: event
});
```

#### Worker Flow

```
Task webhook event (task created or updated)
  ↓
Check: does task have @deep_work label?
  ↓ Yes
Check: does task have a due date?
  ↓ Yes
Extract: task.duration or task.description (parse "2h30m")
  ↓
Calculate event time:
  If due_date = today: schedule for next available 9-12am window
  If due_date = tomorrow: schedule for user's preferred deep work time (e.g., 9am)
  ↓
Create Google Calendar event
  ↓
Store calendar event ID in Todoist task (as comment or description)
  ↓
Return { status: "created", calendar_event_id: "..." }
```

#### Implementation Notes

- Duration parsing can be complex (Todoist format vs. natural language). Start with simple format: "2h", "30m", "2h30m".
- Preferred deep work time should be configurable per user (stored in Worker environment or User KV).
- Handle timezone differences: user's calendar might be in different timezone than worker runtime.
- Backreference: Store calendar event ID in Todoist task so you can delete calendar event if task is deleted.
- Alternative: Instead of creating individual events, create a "Deep Work Block" recurring event and move tasks into it.
- Test with Google Calendar API before enabling (OAuth2 setup can be tricky).

---

### 4. Slack/Discord Notifications

**Priority**: Low  
**Effort**: Small (1-2 hours)  
**Value**: Daily accountability checks; personal notifications to Slack/Discord channel

#### Purpose

This Worker subscribes to multiple events and sends summary notifications to your personal Slack or Discord channel:

1. **Morning message** (7:30 AM, cron trigger) — Your Daily Big 3 and today's calendar
2. **Evening message** (5:30 PM, cron trigger) — Completion stats, daily win, and tomorrow's preview
3. **Streak alerts** (webhook trigger) — When a habit streak breaks or reaches milestone

#### Slack Message Templates

```
[Morning Message]

Good morning! Here's your focus for today.

Your Daily Big 3:
  1. ☐ Finish Q2 project proposal draft
  2. ☐ Schedule family dinner
  3. ☐ Review budget for Q3

Today's Schedule:
  9:00 - 11:00  Team standup, planning
  2:00 - 3:30   Client presentation

Deep Work Windows:
  → 11:30am - 1:00pm (before lunch meeting)
  → 3:30pm - 5:00pm (after client call)

Weather: 72°F, sunny ☀️
Motivation: "The best time to plant a tree was 20 years ago. The second best time is now."

---

[Evening Message]

Evening summary for Apr 15

Completion Today:
  ✓ 12 of 15 tasks completed (80%)
  ✓ 8 tasks in Work, 2 in Body, 2 in Family

Daily Win:
  "Delivered client presentation 2 days early with positive feedback"

Tomorrow's Focus:
  → Finish proposal draft
  → Prepare for Friday kickoff
  → Exercise (2 days in a row!)

Your Streaks:
  🔥 Morning Ritual: 25 days
  🔥 Meditation: 20 days
  🔥 Exercise: 2 days (just started!)

Nice work today. Rest well.
```

#### Discord Webhook Setup

```javascript
// src/discord-notifier.ts
const DISCORD_WEBHOOK_URL = "https://discordapp.com/api/webhooks/...";

async function sendMorningMessage(user: User, env: Env) {
  const big3 = await getTodayBig3(user.id, env);
  const calendar = await getCalendarEvents(user.id, "today");
  const deepWorkWindows = identifyFocusWindows(calendar);

  const embed = {
    title: "🌅 Good morning! Here's your focus for today.",
    color: 3447003, // Blue
    fields: [
      {
        name: "Your Daily Big 3",
        value: big3.map((t, i) => `${i + 1}. ☐ ${t.name}`).join("\n"),
        inline: false
      },
      {
        name: "Today's Schedule",
        value: formatCalendar(calendar),
        inline: false
      },
      {
        name: "Deep Work Windows",
        value: deepWorkWindows.map(w => `→ ${w.start} - ${w.end}`).join("\n"),
        inline: false
      }
    ],
    timestamp: new Date().toISOString()
  };

  await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embeds: [embed] })
  });
}

async function sendEveningMessage(user: User, env: Env) {
  const todayStats = await getTodayStats(user.id);
  const dailyWin = await getDailyWin(user.id); // From Evening Ritual task comment
  const tomorrowBig3 = await getTomorrowBig3(user.id);
  const streaks = await getStreakData(user.id, env);

  const embed = {
    title: "🌙 Evening summary",
    color: 9633983, // Purple
    fields: [
      {
        name: "Completion Today",
        value: `✓ ${todayStats.completed}/${todayStats.total} tasks (${todayStats.percentage}%)`,
        inline: false
      },
      {
        name: "Daily Win",
        value: dailyWin || "Great work today!",
        inline: false
      },
      {
        name: "Tomorrow's Focus",
        value: tomorrowBig3.map((t, i) => `${i + 1}. ${t.name}`).join("\n"),
        inline: false
      },
      {
        name: "Your Streaks",
        value: streaks.map(s => `🔥 ${s.habit}: ${s.count} days`).join("\n"),
        inline: false
      }
    ]
  };

  await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embeds: [embed] })
  });
}
```

#### Cron Triggers

```
[wrangler.toml]
env.production.triggers.crons = [
  "0 7 * * *",  # 7:00 AM (morning message)
  "0 17 * * *"  # 5:00 PM (evening message)
]
```

#### Implementation Notes

- Get user's Daily Big 3 by querying Todoist API for tasks with @big3 label due today.
- Daily Win: query the Evening Ritual task's comments for today's entry.
- Streak data: maintained by Webhook Router or Status Transition Engine (store in KV).
- Discord webhook is simpler than Slack (no OAuth2), but Slack offers more formatting options.
- Alternative: Use Discord bot (more complex setup) for richer interactions (buttons, modals).
- Timezone handling: get user's timezone from Worker KV/config to schedule cron correctly.

---

### 5. Dashboard API

**Priority**: Low  
**Effort**: Large (4-5 hours)  
**Value**: Serves aggregated data for future web dashboard; foundation for Full Focus analytics

#### Purpose

This Worker exposes REST endpoints serving aggregated Full Focus data. A future dashboard UI (React app) calls these endpoints to display:
- Streak visualization (progress bars, milestone markers)
- Goal progress tracking (completion %, timeline)
- Weekly/monthly/quarterly summaries
- Domain score visualization
- Historical trends

The API does not handle authentication (assumes Cloudflare Access or Warp restricts access). It reads from KV and D1 (Cloudflare's SQL database) to serve pre-aggregated data.

#### Endpoints

```
GET /api/streaks
  Returns: all habit streaks with current count, start date, milestone progress
  Response: [
    { habit: "Morning Ritual", count: 25, start: "2026-03-15", streak_type: "daily" },
    { habit: "Meditation", count: 18, start: "2026-03-25", streak_type: "daily" },
    { habit: "Exercise 3x/week", count: 7, start: "2026-04-01", streak_type: "weekly" }
  ]

GET /api/goals
  Returns: current quarter's goals with progress
  Response: [
    { id: "goal123", name: "Finish Q2 proposal", progress: 75, target_date: "2026-06-30", status: "on_track" },
    { id: "goal456", name: "Meditate 70 days", progress: 25, target_date: "2026-06-24", status: "at_risk" }
  ]

GET /api/weekly-summary
  Returns: last 13 weeks of data (completion %, big 3 completion, domain breakdown)
  Response: [
    { week: "Apr 7-13", completion_rate: 78, big3_completion: 3, domains: { work: 18, body: 8, ... } },
    { week: "Apr 14-20", completion_rate: 82, big3_completion: 2, domains: { work: 22, body: 5, ... } },
    ...
  ]

GET /api/domain-scores
  Returns: current quarter's progress by life domain
  Response: [
    { domain: "Work", tasks_completed: 42, goals_on_track: 2, status: "healthy" },
    { domain: "Body", tasks_completed: 15, goals_on_track: 1, status: "needs_attention" },
    ...
  ]

GET /api/historical-trends
  Returns: quarterly trends (completion rate, goal success rate)
  Response: [
    { quarter: "Q1 2026", completion_rate: 71, goal_success: 60 },
    { quarter: "Q2 2026", completion_rate: 78, goal_success: 67 },
    ...
  ]
```

#### Cloudflare D1 Schema

```sql
CREATE TABLE weekly_summaries (
  id TEXT PRIMARY KEY,
  week_start DATE NOT NULL,
  completion_count INT,
  completion_rate FLOAT,
  big3_completion INT,
  updated_at TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE streak_milestones (
  id TEXT PRIMARY KEY,
  streak_id TEXT NOT NULL,
  current_count INT,
  start_date DATE,
  last_completed DATE,
  updated_at TIMESTAMP
);

CREATE TABLE goal_progress (
  id TEXT PRIMARY KEY,
  goal_id TEXT NOT NULL,
  quarter TEXT,
  completion_percent INT,
  status TEXT, -- on_track, at_risk, completed, failed
  updated_at TIMESTAMP
);

CREATE TABLE domain_tasks (
  id TEXT PRIMARY KEY,
  domain TEXT,
  completed INT,
  total INT,
  quarter TEXT,
  updated_at TIMESTAMP
);
```

#### Worker Code (Pseudocode)

```javascript
// src/dashboard-api.ts
import { Router } from "itsy-router";

const router = Router();

router.get("/api/streaks", async (request: Request, env: Env) => {
  const streaks = await env.KV_STREAKS.list();
  const result = [];
  
  for (const { name } of streaks.keys) {
    const data = await env.KV_STREAKS.get(name);
    if (data) {
      result.push(JSON.parse(data));
    }
  }
  
  return new Response(JSON.stringify(result), {
    headers: { "Content-Type": "application/json" }
  });
});

router.get("/api/goals", async (request: Request, env: Env) => {
  const db = env.DB;
  const goals = await db.prepare(
    `SELECT * FROM goal_progress 
     WHERE quarter = ? 
     ORDER BY updated_at DESC`
  ).bind(getCurrentQuarter()).all();
  
  return new Response(JSON.stringify(goals.results), {
    headers: { "Content-Type": "application/json" }
  });
});

router.get("/api/weekly-summary", async (request: Request, env: Env) => {
  const db = env.DB;
  const summaries = await db.prepare(
    `SELECT * FROM weekly_summaries 
     ORDER BY week_start DESC 
     LIMIT 13`
  ).all();
  
  return new Response(JSON.stringify(summaries.results), {
    headers: { "Content-Type": "application/json" }
  });
});

router.get("/api/domain-scores", async (request: Request, env: Env) => {
  const db = env.DB;
  const scores = await db.prepare(
    `SELECT domain, completed, total, 
            ROUND((completed * 100.0 / total), 0) as percentage
     FROM domain_tasks
     WHERE quarter = ?
     ORDER BY domain`
  ).bind(getCurrentQuarter()).all();
  
  return new Response(JSON.stringify(scores.results), {
    headers: { "Content-Type": "application/json" }
  });
});

export default router;

function getCurrentQuarter(): string {
  const month = new Date().getMonth() + 1;
  if (month >= 2 && month <= 4) return "Q1 2026";
  if (month >= 5 && month <= 7) return "Q2 2026";
  if (month >= 8 && month <= 10) return "Q3 2026";
  return "Q4 2026";
}
```

#### Data Aggregation Strategy

This API reads pre-aggregated data (stored in D1), not computed on-demand. The Webhook Router and Status Transition Engine continuously update D1 whenever tasks change:

```
Task completed in Todoist
  ↓ Webhook
Webhook Router validates and queues
  ↓ Queue
Status Transition Engine processes
  ↓ Updates KV + D1
"Increment domain_tasks.completed for [domain], [quarter]"
"Update goal_progress.completion_percent"
  ↓
Dashboard API reads from D1 (fast, pre-aggregated)
```

#### Implementation Notes

- D1 is relatively new (Cloudflare's edge SQL). Start with KV only, migrate to D1 later if needed.
- Aggregation should be done at write-time (when tasks change), not read-time (dashboard request) for speed.
- Dashboard API should be protected by Cloudflare Access or Warp (not public).
- Future enhancement: add `/api/insights` endpoint for AI-generated weekly summaries ("This week you focused heavily on Work and Family. Body is at 20% below quarterly goal.").

---

## Implementation Priority Matrix

This table guides which workflows to build first. Workflows higher in the matrix deliver quick value with less effort.

| Workflow | Platform | Priority | Effort | Value Description | Dependencies |
|----------|----------|----------|--------|-------------------|--------------|
| Webhook Router | CF Worker | High | M | Central event hub; required for all event-driven automation | None |
| Weekly Task Archival | n8n | High | S | Prevents stale tasks; maintains clean project state | None |
| Quarterly Goal Rotation | n8n | High | M | Automates quarter transitions; removes manual section management | None |
| Status Transition Engine | CF Worker | Medium | L | Auto-completes goals when milestones finish; reduces manual tracking | Webhook Router |
| Daily Ritual Reminder | n8n | Medium | S | Escalating reminders for missed rituals; supports habit formation | None |
| Weekly Review Email | n8n | Medium | S | Automated weekly accountability; shows completion rate and progress | None |
| Calendar Event Creator | CF Worker | Medium | M | Time blocks deep work; integrates task system with calendar | None |
| Streak Break Alert | n8n | Low | M | Urgent notification when habit streaks break; encourages recovery | Webhook Router (indirect) |
| Email Smart Routing | n8n | Low | M | Auto-categorizes email → task; reduces manual capture friction | None |
| Slack/Discord Notifications | CF Worker | Low | S | Daily morning/evening summaries to personal channel | Streak tracking (in KV) |
| Dashboard API | CF Worker | Low | L | Serves aggregated data for future UI; foundation for analytics | Webhook Router, Status Transition Engine |

### Getting Started: Recommended Implementation Order

**Phase 1: Foundation (Week 1)**
1. Set up Cloudflare Workers environment (wrangler, D1, KV, queues)
2. Implement **Webhook Router** (3 hours) — this is the foundation for all event-driven workflows
3. Deploy and test with dummy Todoist webhook events

**Phase 2: Quick Wins (Week 2-3)**
1. Implement **Weekly Task Archival** n8n workflow (1-2 hours) — quick value, prevents stale tasks
2. Implement **Quarterly Goal Rotation** n8n workflow (2-3 hours) — automates manual quarter transitions
3. Implement **Daily Ritual Reminder** n8n workflow (1-2 hours) — supports habit adoption

**Phase 3: Medium Complexity (Week 4-5)**
1. Implement **Status Transition Engine** CF Worker (3-4 hours) — requires Webhook Router from Phase 1
2. Implement **Weekly Review Email** n8n workflow (1-2 hours)
3. Implement **Calendar Event Creator** CF Worker (2-3 hours)

**Phase 4: Nice-to-Have (Week 6+)**
1. Implement **Streak Break Alert** n8n workflow (2-3 hours)
2. Implement **Email Smart Routing** n8n workflow (2-3 hours)
3. Implement **Slack/Discord Notifications** CF Worker (1-2 hours)
4. Implement **Dashboard API** CF Worker (4-5 hours)

### Why This Order

- **Webhook Router first**: It's the foundation. Every event-driven workflow depends on it.
- **Quick wins second**: Archive and rotation workflows deliver immediate value with minimal effort. You'll see them working right away.
- **Ritual reminders early**: Directly supports habit formation, which is critical to system adoption.
- **Status transitions in phase 3**: Depends on Webhook Router; more complex logic.
- **Nice-to-have last**: Email routing, streak alerts, dashboard are enhancements that optimize the system once it's stable.

---

## Technical Stack & Deployment

### n8n Setup

```bash
# Option 1: n8n Cloud (recommended for simplicity)
# Sign up at app.n8n.cloud, create account, start building workflows

# Option 2: Self-hosted n8n
npm install -g n8n
n8n start

# Create workflows via UI
# Workflows are version-controlled as JSON in n8n
```

### Cloudflare Workers Setup

```bash
# Install wrangler CLI
npm install -g wrangler

# Create project
wrangler init fullfocus-automation

# Set up KV, D1, and queues in wrangler.toml
[env.production]
kv_namespaces = [
  { binding = "EVENTS", id = "..." },
  { binding = "STREAKS", id = "..." },
  { binding = "KV_STREAKS", id = "..." }
]

d1_databases = [
  { binding = "DB", database_name = "fullfocus", database_id = "..." }
]

queues.consumers = [
  { queue = "webhook-events", handlers = ["handlers/webhook-queue"] }
]

# Deploy
wrangler deploy --env production
```

### Todoist Webhook Registration

In Todoist Settings > Integrations > Webhooks:
1. Add webhook endpoint: `https://fullfocus-automation.example.workers.dev/webhook`
2. Secret key: Generate and store in Cloudflare Worker environment
3. Events: Select which events to subscribe (task completed, task created, etc.)

### n8n → Todoist Integration

In n8n, use the official Todoist integration:
1. Add node: "Todoist"
2. Authenticate with personal API token (from Todoist Settings)
3. Choose operation (Get Task, Create Task, Update Task, etc.)

---

## Security Considerations

### HMAC Validation (Critical)

All Todoist webhooks include an HMAC-SHA256 signature. Validate it:

```javascript
import { createHmac } from "crypto";

function validateHmac(payload: string, signature: string, secret: string): boolean {
  const computed = createHmac("sha256", secret)
    .update(payload)
    .digest("base64");
  return computed === signature;
}
```

### API Token Security

- Store Todoist API tokens in Cloudflare Secrets (not in code)
- Use `wrangler secret put TODOIST_API_TOKEN` to store
- Rotate tokens quarterly
- Use separate tokens for different automations if possible (one for n8n, one for Workers)

### Rate Limiting

- Todoist API has rate limits (120 requests/min for personal use)
- Implement backoff + retry logic in Workers
- Queue events instead of processing synchronously

### Least Privilege

- n8n workflows should have minimal permissions (only what they need)
- Workers should only read/write to specific KV namespaces
- Use scoped Todoist tokens if possible

---

## Testing Strategy

### n8n Workflow Testing

1. **Test mode**: n8n has built-in test mode. Run workflow with dummy task data.
2. **Dry run**: Execute workflow without committing changes (get task without updating).
3. **Production staging**: Test on a copy of production data first.

### Cloudflare Workers Testing

```bash
# Unit tests
npm test

# Local dev
wrangler dev

# Deploy to staging
wrangler deploy --env staging
```

### End-to-End Testing

1. Create a test task in Todoist
2. Trigger the automation (manually or wait for cron)
3. Verify expected state in Todoist
4. Check logs in n8n or Cloudflare Workers dashboard

---

## Monitoring & Debugging

### n8n Workflows

- Dashboard shows execution history (success/failure)
- Failed runs can be replayed
- Logs are available per workflow (Settings > Logs)

### Cloudflare Workers

- View logs: `wrangler tail fullfocus-automation`
- Monitor in Cloudflare dashboard (Analytics > Workers)
- KV and D1 inspectors available in dashboard

### Todoist API

- Monitor webhook delivery in Todoist Settings > Webhooks
- Failed deliveries are retried automatically
- Check for "Event processing took >X seconds" errors

---

## Future Enhancements

1. **AI-generated weekly summaries** — Use an LLM API (OpenAI, Claude) to analyze weekly data and generate insights
2. **Mobile app notifications** — Send native push notifications to iOS/Android via Firebase Cloud Messaging
3. **Custom Todoist UI extension** — Todoist allows custom UI extensions; build a Full Focus dashboard widget
4. **Cross-device sync** — iOS Shortcuts / Android Tasker to trigger automations from device level
5. **Goal achievement prediction** — ML model that predicts if a goal is on track to complete based on historical patterns
6. **Collaborative goals** — For team/family goals, trigger notifications to others when milestones complete
7. **Voice-activated rituals** — Alexa/Google Home integration to speak rituals and mark complete by voice

---

## Conclusion

This roadmap describes 11 automation workflows that, when implemented, will transform the Full Focus System from a manual practice into a highly supported, data-informed operating system. The Webhook Router is the critical foundation; once it's in place, every other workflow can be built independently.

Start with the High-priority items in Phase 1-2 (Webhook Router, Weekly Archival, Quarterly Rotation, Ritual Reminders). These take ~10-15 hours total and deliver immediate value. Then progress to Phase 3-4 as you see fit.

Each workflow is documented in enough detail to implement without re-reading this roadmap. Good luck.
