// These ambient module declarations silence TypeScript errors for modules
// without bundled type definitions. The actual types are not needed for
// compilation since we rely on runtime behaviour only.
declare module 'undici';
declare module '@modelcontextprotocol/sdk/server';
declare module '@modelcontextprotocol/sdk/transports/stdio';
declare module 'zod';