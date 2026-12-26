# Project instructions

## Shared environment requirements

- Use Node.js 24.x and the npm supplied with that installation. Never fall back to another Node.js major version.
- On Windows use `npm.cmd` and `npx.cmd`. On other platforms use `npm` and `npx`.
- Use Git for version control. GitHub CLI is optional unless a task requires it.
- Use the machine's configured Node.js 24 environment. Keep machine-specific paths out of shared scripts and package configuration.

## Local Windows setup

On the original workstation, Node.js 24 and GitHub CLI have the locations below.
In every independent PowerShell execution that uses these tools or their children,
run this block **in the same process** before verification and the requested command.
This includes build tools, tests, and package scripts. Never assume a previous
process or the VS Code integrated terminal has initialized PATH.

```powershell
$nodeDir = 'D:\node24'
$ghDir = 'C:\Program Files\GitHub CLI'
if (Test-Path -LiteralPath "$ghDir\gh.exe" -PathType Leaf) {
    $env:Path = "$ghDir;$env:Path"
}
if (Test-Path -LiteralPath "$nodeDir\node.exe" -PathType Leaf) {
    $env:Path = "$nodeDir;$env:Path"
}
```

On other machines skip this local block. Use the local version manager or
process PATH to select Node.js 24 for each new shell. Preserve existing PATH
entries so child processes inherit the selected tools.

## Environment verification

Before Node.js work in each PowerShell process, run this check after setup.
On the original workstation also require the paths under `$nodeDir` above.

```powershell
$nodePath = node -p "process.execPath"
if ($LASTEXITCODE -ne 0 -or (node --version) -notmatch '^v24\.') {
    throw 'Node.js 24 is required.'
}
$npmPath = (Get-Command npm.cmd -ErrorAction Stop).Source
if ((Split-Path $nodePath) -ne (Split-Path $npmPath)) {
    throw 'Check that npm.cmd belongs to the selected Node.js installation.'
}
$nodePath
$npmPath
node --version
npm.cmd --version
if ($LASTEXITCODE -ne 0) { throw 'npm verification failed.' }
```

For version managers with separate shims or other operating systems, verify
the active Node.js major version and npm pairing through the manager or shell
instead of assuming a shared directory. If verification fails, stop dependent
operations and report the issue. Do not automatically install or repair tools.

## Command examples

After setup and verification, append the requested command to the same shell
execution. For example, use `npm.cmd run dev` or `npm.cmd test` on Windows
when the corresponding script exists.

## Environment protection

Unless explicitly requested, leave system and user environment variables,
PowerShell profiles, global npm configuration, existing Node.js installations
(including Node.js 20), and `.vscode/settings.json` unchanged.

## Language Policy

- Write AGENTS.md and SKILL.md files in English.
- Use English for source code identifiers,
  code comments and Git commit messages.
- Write project documentation, including
  NOTES.md, FEATURE_WORKFLOW.md, API research,
  and retrospectives, in Ukrainian.
- Preserve original prompts, approved plans,
  commands, error messages, and technical logs
  in their original language when verbatim
  reproduction is required.
- Communicate with the Product Owner in Ukrainian.
- Provide plans, explanations, questions,
  implementation reports, and review summaries
  in Ukrainian.
- Use Ukrainian for the application interface
  unless explicitly agreed otherwise.
- Preserve original content from external
  sources according to the requirements
  of the current feature.
- Keep established technical terms and team
  role names in English where appropriate.

## GitHub CLI and the Windows sandbox

- On the original workstation, GitHub CLI is installed and authenticated
  under the primary Windows user account.
- HTTP 401 in the sandbox may result from restricted access to Windows
  Credential Manager. Do not recommend or initiate reauthentication
  based on that response alone.
- Run local Git operations in the sandbox whenever the environment permits.
- If an operation requires GitHub authentication and cannot run in the
  sandbox, request one-time permission to run it outside the sandbox.
- Never print tokens, passwords, or other secrets. Never copy credentials
  into the sandbox or disable isolation.
- Preserve existing project instructions unless a change is necessary.

## Team Roles and Collaboration

### Roles and responsibilities

| Role | Team member or tool | Responsibilities |
|---|---|---|
| Product Owner (PO) | Eduard | Defines business requirements, priorities, and acceptance criteria. Approves plans, decides how to address review findings, and signs off on feature completion. |
| AI Consultant | ChatGPT (Техно) | Helps the PO analyze requirements, prepare prompts, evaluate architectural decisions, conduct manual reviews, and improve the agentic development process. |
| AI Coding Agent | Codex | Investigates the project, asks clarifying questions, prepares plans, implements approved tasks, runs tests, fixes defects, and maintains documentation. |
| Automated Code Review | `/review` | Provides an additional automated code review to identify potential defects. |

### Collaboration principles

- The PO has final decision-making authority.
- The PO relays recommendations from the AI Consultant to Codex. Codex independently assesses their technical validity and reports risks to the PO.
- Codex proposes improvements outside the approved scope to the PO and waits for approval before implementing them.
- In reports, Codex distinguishes requested changes from its own technical decisions.
- Codex commits and pushes only with PO approval.
- Document only actual actions, checks, and decisions. Attribute participation to the AI Consultant only when the PO has confirmed it.
- In documentation and retrospectives, use the short labels PO, AI Consultant, Codex, and `/review`.

## Feature Development Workflow

Before starting work on a new feature, read
[Feature Development Workflow](docs/FEATURE_WORKFLOW.md)
and follow its applicable stages and checkpoints.

- Treat the workflow as the standard procedure
  for feature development.
- Track the current stage and completed steps.
- Briefly announce the beginning of each stage.
- Perform the steps assigned to Codex within
  the approved scope.
- Do not perform responsibilities assigned
  to the Product Owner.
- Stop at approval checkpoints and wait
  for the Product Owner's decision.
- Continue from the appropriate workflow step
  after receiving approval.
- Do not request repeated approval for actions
  that have already been explicitly approved.
- Explain why any step is not applicable.
- Report blocked or unverified steps honestly.
- Consult the relevant previous retrospective
  when available.
- Follow the requirements of the current
  homework assignment and feature specification.
- Do not treat the workflow itself as permission
  to implement changes, commit, push, or change
  repository visibility.
- Do not start the next feature without
  an explicit instruction from the Product Owner.
