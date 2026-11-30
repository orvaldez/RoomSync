import { Router, type Request, type Response } from "express";

const router = Router();

/**
 * The commit this server was built from, or null when it isn't known (any
 * run outside Render). Render sets RENDER_GIT_COMMIT on every deploy, and the
 * CD job (#118) waits for it to match the commit it just deployed. The
 * repository is public, so the SHA tells no one anything they couldn't read.
 */
export function deployedCommit(): string | null {
  return process.env.RENDER_GIT_COMMIT || null;
}

router.get("/health", (_req: Request, res: Response) => {
  res
    .status(200)
    .json({ status: "ok", service: "roomsync-api", commit: deployedCommit() });
});

export default router;
