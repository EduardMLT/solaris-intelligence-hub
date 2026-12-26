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

## Communication

Respond in Ukrainian unless the user requests another language.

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

### Ролі та відповідальність

| Роль | Учасник або інструмент | Відповідальність |
|---|---|---|
| Product Owner (PO) | Едуард | Визначає бізнес-вимоги, пріоритети й критерії готовності. Затверджує плани, ухвалює рішення за результатами рев’ю та погоджує завершення роботи над функціональністю. |
| AI Consultant | ChatGPT (Техно) | Допомагає PO аналізувати вимоги, готувати промпти, оцінювати архітектурні рішення, проводити ручне рев’ю та вдосконалювати процес агентної розробки. |
| AI Coding Agent | Codex | Досліджує проєкт, ставить уточнювальні запитання, складає плани, реалізує погоджені задачі, тестує, виправляє дефекти й веде документацію. |
| Automated Code Review | `/review` | Виконує додаткове автоматизоване рев’ю коду й виявляє потенційні дефекти. |

### Принципи взаємодії

- Остаточні рішення приймає PO.
- PO передає Codex рекомендації AI Consultant. Codex самостійно оцінює їхню технічну коректність і повідомляє PO про ризики.
- Покращення поза погодженим обсягом роботи Codex спершу пропонує PO й реалізує після погодження.
- У звітах Codex відокремлює запитані зміни від власних технічних рішень.
- Codex виконує коміт і push лише після погодження PO.
- У документації фіксуй лише фактичні дії, перевірки й рішення. Участь AI Consultant зазначай лише за підтвердженням PO.
- Веди документацію українською мовою, зберігай назви ролей англійською. У документації та ретроспективах використовуй короткі позначення PO, AI Consultant, Codex і `/review`.
