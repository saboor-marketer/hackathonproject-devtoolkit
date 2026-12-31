import type { ComponentType } from "react";
import JsonFormatter from "./JsonFormatter";
import UuidGenerator from "./UuidGenerator";
import PasswordGenerator from "./PasswordGenerator";
import UrlCodec from "./UrlCodec";
import Base64Codec from "./Base64Codec";
import QrGenerator from "./QrGenerator";
import TimestampConverter from "./TimestampConverter";
import Minifier from "./Minifier";

/**
 * Dedicated workspace component for every tool id in src/data/tools.ts.
 * Tool implementations are intentionally isolated in src/tools/*.
 */
export const TOOL_COMPONENTS: Record<string, ComponentType> = {
  "json-formatter": JsonFormatter,
  "uuid-generator": UuidGenerator,
  "password-generator": PasswordGenerator,
  "url-encoder": UrlCodec,
  base64: Base64Codec,
  "qr-code": QrGenerator,
  timestamp: TimestampConverter,
  minifier: Minifier,
};
