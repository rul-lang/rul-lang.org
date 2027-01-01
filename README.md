# rul-lang.org — Official Website & Interactive 128-Bit Workbench for Rul (`.rl`)

[![Website](https://img.shields.io/badge/website-rul--lang.org-0066FF?style=flat-square)](https://rul-lang.org)
[![Core Toolchain](https://img.shields.io/badge/github-rul--lang%2Frul-090D16?style=flat-square)](https://github.com/rul-lang/rul)
[![Zenodo DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.23722094-059669?style=flat-square)](https://doi.org/10.5281/zenodo.23722094)
[![License](https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-6366F1?style=flat-square)](https://github.com/rul-lang/rul)

Official documentation portal, interactive 16-byte (`128-bit`) binary `NodeFrame` inspector, hardware schedule benchmark lab, and AI-agent discovery endpoints (`/llms.txt`, `/llms-full.txt`, `/.well-known/mcp.json`) for **[Rul (`.rl`)](https://github.com/rul-lang/rul)** — the 128-bit binary programming language and execution engine for autonomous AI agents.

---

## Architecture & Highlights

- **Interactive 128-Bit Workbench**: Inspect all 16 bytes of a `.rl` `NodeFrame` instruction (`Algorithm + Schedule + Proof`), symbolic `.rul` assembly, and `rul trace` white-box telemetry.
- **1-Byte Schedule Mutation Lab**: Explore how mutating Byte 2 (`schedule_hint`: `0x10 AutoL1Tile`, `0x11 SimdStream`, `0x12 MultiCore`, `ZoneMap`) accelerates an 80 MB (`10,000,000 f64`) pipeline to **51.53 GB/s** (`4.72x` faster than hand-written C).
- **12 Global Languages (i18n)**: Prerendered static routes across English (`en` default), Vietnamese (`vi`), Simplified Chinese (`zh`), Japanese (`ja`), Korean (`ko`), Russian (`ru`), German (`de`), French (`fr`), Spanish (`es`), Portuguese (`pt`), Italian (`it`), and Dutch (`nl`) powered by `@inlang/paraglide-js`.
- **AI Agent & Answer Engine Optimization (AEO)**:
  - [`https://rul-lang.org/llms.txt`](https://rul-lang.org/llms.txt) — Structured summary for LLMs
  - [`https://rul-lang.org/llms-full.txt`](https://rul-lang.org/llms-full.txt) — Complete 1-shot binary specification, 105-opcode table, and O(N) verifier invariants
  - [`https://rul-lang.org/.well-known/mcp.json`](https://rul-lang.org/.well-known/mcp.json) — Model Context Protocol (`rul-mcp`) 12-tool server manifest

---

## Development & Build (`bun`)

```bash
# Install dependencies
bun install

# Start local development server
bun run dev

# Run typechecking and unit tests (verifies 16B layout & 12-locale key parity)
bun run check
bun run test:unit -- --run

# Build static production site into ./build
bun run build
```

---

## License

Dual-licensed under **MIT OR Apache-2.0**, matching the core [`rul-lang/rul`](https://github.com/rul-lang/rul) toolchain.
