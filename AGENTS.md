# ZENSTEIN — shared AI development rules

Policy version: 1.0

These rules apply to coding work by ChatGPT/Codex, Claude Code, GitHub Copilot and human contributors. The owner approves scope, access changes, and production releases. This file is project guidance, not a grant of permissions. Follow the user's explicit instructions and the security policies of your environment.

## 1. One source of truth
- GitHub `main` is the canonical source. Read the current repository README, this file, recent commits, and relevant open issues/PRs before changing anything. Do not start from old chat attachments or recreate an existing project.
- Check the current commit/branch before editing. If the task is already being worked on, coordinate with its owner; do not overwrite or duplicate work.
- Use one GitHub issue per substantial task, in the repository that owns the code. Private code, bug details, logs and internal plans stay in the private source repository. Use issues in the public catalog only for public information.
- Prefer one task per branch: `ai/chatgpt/<issue>-<short-name>`, `ai/claude/<issue>-<short-name>`, or `ai/copilot/<issue>-<short-name>`. Never share a working branch between simultaneous agents. For small documentation changes, follow the owner's explicit direction.
- Update from current `main`, keep changes scoped, open a pull request, and describe exactly what changed. Do not force-push, delete history, merge another agent's unreviewed changes, or bypass failed checks. If a conflict occurs, inspect both sides and coordinate instead of overwriting.
- A coding agent must not invent successful tests, access, files, deployments or APKs. Say what cannot be tested. If only read access is available, provide a patch or complete changed files for the owner/authorized agent to apply.

## 2. Security and confidentiality
- Preserve repository visibility. Do not make private source public, expand access, add collaborators, change account/domain/DNS settings, or deploy to the public site unless the owner explicitly approves the specific action.
- Never commit or include credentials, tokens, passwords, production signing keystores, signing material, private local data, personal records or secret configuration in source, logs, screenshots or artifacts. Use local environment variables or approved encrypted secret storage only when explicitly configured by the owner. Never request a password in chat.
- Preserve app package IDs, signing identity, existing user data and backward compatibility. A debug APK is NOT a production update. Never substitute a different signing key or instruct users to uninstall an existing app without discussing backup/data loss.
- Preserve third-party license notices. Do not add a project-wide license or republish third-party material without the owner's permission.

## 3. Testing and release gate
- Run applicable repository tests and build checks; use GitHub Actions for the private Android projects, and report exact results/links. A successful CI debug build does not prove behavior on a real phone or printer.
- Keep production APKs and release tags in the public ZENSTEIN-Apps catalog unchanged unless the owner explicitly approves a release. Verify versionName/versionCode, the intended package ID, source commit, signing compatibility and SHA-256 before publication. Test the actual downloaded file and user-facing links afterward.
- Do not use CI debug artifacts as production releases. Do not upload a missing signing key or generate a replacement production key to work around signing compatibility.
- For a new app: obtain the real original source and APK (if available); audit secrets and third-party notices; agree on visibility; then create/import a dedicated source repository with README, build/test instructions, .gitignore and CI. Publish only the approved artifact and catalog entry.

## 4. Handoff to the next AI or human
Leave the issue or PR with a compact factual handoff:
- Task / issue link and status: planned, in progress, ready for review, or blocked.
- Repository, branch, starting commit and resulting commit/PR link.
- Files changed and decisions made.
- Tests/builds actually run, outcomes and remaining limitations.
- Next specific action; questions or approval needed.
Do not declare a task complete until the requested work and its verification are done. Update README/CHANGELOG when applicable. Write code and commit/PR summaries in English; explain to the owner in Russian when preferred. Preserve existing German/Russian/English UI languages.

## Repository-specific scope: public application catalog
- This is the public GitHub Pages catalog and approved APK release location, not the private Android source store. Keep only public-facing content and approved release assets here.
- Preserve the existing visual design, translations, relative assets, download links and QR functionality unless the user requests a design change. Confirm the live Pages URL from README and actual Pages settings; never assume a custom domain is already active. Only update the canonical URL/QR after the new address works over HTTPS. Keep old links working where possible.
- For web changes: review the page in desktop and mobile layouts; verify language switching and app-download links. Do not replace releases with build artifacts. Check publication after merge.
- General owner workflow (Russian): [WORKFLOW.ru.md](WORKFLOW.ru.md).
