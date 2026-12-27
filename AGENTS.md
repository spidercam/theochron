## ui-sdk

Before using ui-sdk, follow the ui-sdk skill if installed and read `node_modules/@ui-sdk/react/docs/llms.txt`.

When building a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `node_modules/@ui-sdk/react/docs/rendering.md`.

## Pages domain verification

For a quick check, inspect the HTTPS redirect from `https://theochron.com/` to `https://www.theochron.com/` and verify the homepage. If the domain is still propagating and monitoring is requested, run `gh workflow run pages-domain.yml --ref master` once and share the Actions run link. The manual workflow retries for roughly 30–45 minutes from one GitHub runner. It checks TLS, the redirect and homepage content without changing DNS or Pages settings. A successful run only confirms that runner's view. If the user needs confirmation through completion, check the final result.

## Local verification

Run `mise run verify` before pushing. See the README for prerequisites.
