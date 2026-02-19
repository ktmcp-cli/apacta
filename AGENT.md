# AGENT.md — Apacta CLI for AI Agents

This document explains how to use the Apacta CLI as an AI agent.

## Overview

The `apacta` CLI provides access to the Apacta API.

## Prerequisites

```bash
apacta config set --api-key <key>
```

## All Commands

### Config

```bash
apacta config set --api-key <key>
apacta config set --base-url <url>
apacta config show
```

### API Calls

```bash
apacta call            # Make API call
apacta call --json     # JSON output for parsing
```

## Tips for Agents

1. Always use `--json` when parsing results programmatically
2. Check `apacta --help` for all available commands
3. Configure API key before making calls
