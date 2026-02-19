![Banner](https://raw.githubusercontent.com/ktmcp-cli/apacta/main/banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# Apacta CLI

> **⚠️ Unofficial CLI** - Not officially sponsored or affiliated with Apacta.

A production-ready command-line interface for Apacta — API for a tool to craftsmen used to register working hours, material usage and quality assurance.
# Endpoint
The endpoint `https://app.apacta.com/api/v1` should be used to communicate with the API. AP

## Features

- **Full API Access** — All endpoints accessible via CLI
- **JSON output** — All commands support `--json` for scripting
- **Colorized output** — Clean terminal output with chalk
- **Configuration management** — Store API keys securely

## Installation

```bash
npm install -g @ktmcp-cli/apacta
```

## Quick Start

```bash
# Configure API key
apacta config set --api-key YOUR_API_KEY

# Make an API call
apacta call

# Get help
apacta --help
```

## Commands

### Config

```bash
apacta config set --api-key <key>
apacta config set --base-url <url>
apacta config show
```

### API Calls

```bash
apacta call            # Make API call
apacta call --json     # JSON output
```

## JSON Output

All commands support `--json` for structured output.

## API Documentation

Base URL: `https://app.apacta.com/api/v1`

For full API documentation, visit the official docs.

## Why CLI > MCP?

No server to run. No protocol overhead. Just install and go.

- **Simpler** — Just a binary you call directly
- **Composable** — Pipe to `jq`, `grep`, `awk`
- **Scriptable** — Works in cron jobs, CI/CD, shell scripts

## License

MIT — Part of the [Kill The MCP](https://killthemcp.com) project.
