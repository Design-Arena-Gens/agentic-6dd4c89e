export interface BuildManifest {
  version: string;
  gitCommit: string;
  contentHash: string;
  cookProfile: "pc" | "ps5" | "xbox";
  createdAt: string;
}

export function createBuildManifest(version: string, cookProfile: BuildManifest["cookProfile"]): BuildManifest {
  const manifest: BuildManifest = {
    version,
    gitCommit: process.env.GIT_COMMIT ?? "dev",
    contentHash: Math.random().toString(36).slice(2),
    cookProfile,
    createdAt: new Date().toISOString()
  };

  return manifest;
}
