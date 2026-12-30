import Link from "next/link";
import { CalloutBox } from "./CalloutBox";

/** Dated notice for pages whose housing guidance changed after HUD's May 22, 2026 memo. */
export function HudMemoNotice() {
  return (
    <CalloutBox tone="warning" title="Updated December 28, 2026: HUD changed its ESA policy">
      HUD&apos;s May 22, 2026 memo changed how it handles housing complaints about untrained emotional
      support animals. The Fair Housing Act itself did not change, but approval and fee waivers are not
      automatic. Read{" "}
      <Link
        href="/blog/hud-may-2026-esa-memo-texas-renters/"
        className="font-semibold text-brand-700 underline hover:text-brand-800"
      >
        what the memo means for Texas renters
      </Link>
      .
    </CalloutBox>
  );
}
