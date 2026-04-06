# silo-zap1

[![npm](https://img.shields.io/npm/v/@frontiercompute/silo-zap1)](https://www.npmjs.com/package/@frontiercompute/silo-zap1)
![downloads](https://img.shields.io/npm/dw/@frontiercompute/silo-zap1)
![license](https://img.shields.io/npm/l/@frontiercompute/silo-zap1)

Attest Silo agent actions to Zcash via ZAP1.

Silo picked ZEC for private AI payments. This fills the missing piece: on-chain proof of what your agent actually did. Every action gets a leaf hash anchored to the Zcash chain via [ZAP1](https://github.com/Frontier-Compute/zap1).

## Install

```
npm install @frontiercompute/silo-zap1
```

Zero runtime dependencies. Works with any Silo agent.

## Usage

```typescript
import { attestAction, attestSession, verifyProof } from "@frontiercompute/silo-zap1";

const config = {
  apiKey: "your-api-key",
  agentId: "freysa-prod-01",
};

// Attest a single action
const result = await attestAction(config, {
  actionType: "tool_call",
  inputHash: "sha256-of-input",
  outputHash: "sha256-of-output",
});
console.log(result.leafHash);   // 0xabc...
console.log(result.verifyUrl);  // https://pay.frontiercompute.io/verify/0xabc...

// Attest session start/end
await attestSession(config, { action: "start" });
await attestSession(config, { action: "end", actionCount: 12 });

// Verify a proof
const proof = await verifyProof("https://pay.frontiercompute.io", result.leafHash);
```

## API

**`attestAction(config, action)`** - Attest one agent action. Returns `{ leafHash, verifyUrl }`.

**`attestSession(config, session)`** - Attest a session start or end event.

**`verifyProof(apiUrl, leafHash)`** - Check inclusion proof for a leaf hash.

## Protocol

Built on [ZAP1](https://github.com/Frontier-Compute/zap1) - a Zcash memo-anchored attestation protocol. Live proofs visible at `https://pay.frontiercompute.io/verify/{leafHash}`.

## Related Packages

| Package | What it does |
|---------|-------------|
| [@frontiercompute/zcash-ika](https://www.npmjs.com/package/@frontiercompute/zcash-ika) | Zcash + Bitcoin signing via Ika 2PC-MPC |
| [@frontiercompute/zcash-mcp](https://www.npmjs.com/package/@frontiercompute/zcash-mcp) | MCP server for Zcash (22 tools) |
| [@frontiercompute/openclaw-zap1](https://www.npmjs.com/package/@frontiercompute/openclaw-zap1) | OpenClaw skill for ZAP1 attestation |
| [@frontiercompute/zap1](https://www.npmjs.com/package/@frontiercompute/zap1) | ZAP1 attestation client |

## License

MIT
