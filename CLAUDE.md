# CLAUDE.md

@AGENTS.md

## Read this first

This repo's defining rule is **aggressive module splitting**: one concern per
file, one exported component/function per file, and a hard 100-line limit on
every `src/**/*.{ts,tsx}` file. Run `npm run check:size` before finishing any
change. When splitting a module into a folder, keep `index.ts` as a pure re-export
barrel so existing import paths still resolve.

`AGENTS.md` above is the authoritative working agreement. Follow it in full.
