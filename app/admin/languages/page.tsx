import { redirect } from "next/navigation";

/**
 * Languages is a tab of the analytics dashboard (Louis, 2026-11-29: "not
 * admin, analytics page"). This address only forwards there, so the one
 * implementation is components/admin/LanguagesTab.tsx.
 */
export default function LanguagesRedirect() {
  redirect("/admin/analytics?tab=languages");
}
