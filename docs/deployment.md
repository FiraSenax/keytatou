# Publishing and verifying the studio

[Live app](https://firasenax.github.io/keytatou/) · [Workflow](../.github/workflows/pages.yml) · [Run history](https://github.com/FiraSenax/keytatou/actions/workflows/pages.yml) · [Public checksums](https://firasenax.github.io/keytatou/SHA256SUMS)

## From pull request to deployment

| Stage | Evidence |
| --- | --- |
| Static site | A fresh runner builds the [listed files](../scripts/site-policy.cjs) with Node's standard library. Tests reject extra files, links and changed bytes. Generated assets must match their tracked versions. |
| Rendering and local AI | Locked dependencies run the geometry, typography, layer, numbering, laser, local bridge and offline bundle suites. |
| Browser and exports | A second build must have the same manifest digest. Chrome checks pixels, native dimensions, DPI, downloaded layers, fit controls, project privacy and a 390 px viewport. |
| Dependency review | Pull requests are checked for newly introduced dependencies with known advisories of moderate or greater severity in any scope. |
| Required checks | An aggregate check requires all applicable jobs to succeed. CodeQL is enforced separately through a GitHub ruleset. |
| Attest and publish | On a push or manual run from `main`, GitHub attests the manifest digest, checks the current branch tip and deploys the artifact from that workflow run. These privileged jobs run on fresh runners without a source checkout. |
| Verify public deployment | A read-only job reproduces the build, verifies its attestation against the commit and workflow, then compares the public root, manifest and every listed file over HTTPS. It retries while the CDN updates. |

Pull requests use read-only job permissions. The Pages artifact is uploaded only on `main` and retained for one day. The deploy job alone receives `pages: write`. The attestation job alone receives `attestations: write`. Both use short-lived GitHub OIDC identities. The site uses the standard project URL on `github.io`. Forks using a custom domain need to adapt the URL check in `scripts/verify-live.cjs`.

## Verify a deployment yourself

In a clean checkout of the **deployed commit**, use Node 24 and a current authenticated GitHub CLI. Find the commit on the successful workflow run. Check it before running code from it. The following commands reproduce the build without installing project dependencies.

```sh
set -eu
export GITHUB_REPOSITORY=FiraSenax/keytatou
revision=$(git rev-parse HEAD)
node scripts/build_web.cjs --site
gh attestation verify _site/SHA256SUMS --repo "$GITHUB_REPOSITORY" \
  --signer-workflow "$GITHUB_REPOSITORY/.github/workflows/pages.yml" \
  --source-ref refs/heads/main --source-digest "$revision" --deny-self-hosted-runners
node scripts/verify-live.cjs
```

A successful comparison establishes that the served files match the attested manifest at the time of the check. The trust chain includes the repository maintainers, GitHub's runners, the pinned actions and GitHub Pages. Runner images, Chrome and runtime patch versions receive upstream updates.

## Verify release downloads

Starting with v0.7.0, the workflow builds and attests both downloadable files from the same revision as Pages. The ZIP contains the skill runtime, guides and artwork from an explicit list. Builds use stable timestamps and file order. Unpacking the ZIP and running its project and image prompt commands are part of the required build. The separate provenance job receives only digests. The final job rebuilds the files and verifies the signed provenance. Publishing a tagged release remains a separate maintainer action.

Run this in a fresh directory with a current authenticated GitHub CLI. Choose a release version. These commands verify both the immutable release and the workflow provenance of its downloaded files, including the source commit and hosted runner.

```sh
set -eu
repo=FiraSenax/keytatou
tag=v0.8.1
gh release verify "$tag" --repo "$repo"
revision=$(gh api "repos/$repo/commits/$tag" --jq '.sha')
for file in keytatou.zip keytatou-offline.html; do
  gh release download "$tag" --repo "$repo" --pattern "$file"
  gh release verify-asset "$tag" "$file" --repo "$repo"
  gh attestation verify "$file" --repo "$repo" \
    --signer-workflow "$repo/.github/workflows/pages.yml" \
    --source-ref refs/heads/main --source-digest "$revision" --deny-self-hosted-runners
done
```

To reproduce both files in a clean checkout at the tagged commit, run `node scripts/build-release.mjs ../downloads` with Node 24 and a fresh destination. Compare the digests with those of the verified downloads. For a release, verify the main workflow, build from its exact commit, create a signed annotated tag and draft the release with both files and SHA256SUMS. Verify the two downloaded draft assets against that commit's attestations before publishing. Run the checks above on the public release. GitHub's source archives are separate from the skill ZIP.

## Repository settings

These settings live on GitHub. Forks must configure them separately. Inspect [active rules](https://github.com/FiraSenax/keytatou/rules), the Pages environment, Actions permissions and Code security after changing ownership or adding maintainers.

- `Protect main` requires signed commits, an up-to-date pull request, resolved conversations, squash merges, all five named Actions checks and CodeQL results. It blocks deletion and force pushes. Its bypass list is empty.
- `Owner review` requires a current approval from the code owner. Only `FiraSenax` can bypass this **review rule** during a PR merge. GitHub applies the exception to any PR merged by that account. Use it only for the sole maintainer's own work. Remove it once a second maintainer can review. The core checks remain mandatory.
- `Create version tags` restricts new `v*` tags to the owner account `FiraSenax`. The exception only applies to tag creation.
- `Limit workflow triggers` permits `push`, `pull_request`, `workflow_dispatch` and `schedule` across the repository. Review this policy before adding a workflow with a different trigger.
- `Protect version tags` prevents updates and deletion of existing `v*` tags. Immutable releases are enabled. Check assets on a draft before publishing a release.
- Actions uses an allowlist, SHA pinning, read-only default token permissions and approval for all external contributors' fork runs. Workflow tokens cannot approve PRs. The `github-pages` environment allows only the `main` branch with administrator bypass disabled.
- Secret scanning, push protection, private reporting, Dependabot alerts, security updates and CodeQL default setup are enabled. Dependency updates require the same review and checks. Repository administrators can change settings, so review them periodically.

## Recover from a failed deployment

1. Inspect the failed job and the [last deployment](https://github.com/FiraSenax/keytatou/deployments). A failed verification can occur after Pages has switched versions. Check the public manifest.
2. For a transient failure, dispatch the complete workflow on the current `main`. This creates a fresh artifact and attestation. For a regression, submit a signed revert through a PR and merge after checks pass.
3. If serving the site poses immediate risk, unpublish it via Pages settings and pause deployments pending review. Follow the [private reporting process](../SECURITY.md) for sensitive details.
4. Resume from the reviewed `main` revision and verify the live bytes. Preserve the run URL and revision in the incident record.

[GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Verifying attestations](https://cli.github.com/manual/gh_attestation_verify) · [Ruleset behavior](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
