import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'node:util';

globalThis.TextDecoder = TextDecoder as typeof globalThis.TextDecoder;
globalThis.TextEncoder = TextEncoder;