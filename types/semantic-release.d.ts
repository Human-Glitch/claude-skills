declare module "@semantic-release/release-notes-generator" {
  export function generateNotes(pluginConfig: { preset?: string }, context: object): Promise<string>;
}

declare module "@semantic-release/commit-analyzer" {
  export function analyzeCommits(pluginConfig: { preset?: string }, context: object): Promise<string | null>;
}
