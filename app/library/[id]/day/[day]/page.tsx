"use client";

export const dynamic = "force-dynamic";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import BibleYearDayPage from "../../../../../components/library/BibleYearDayPage";
import { isBibleYearStudyId } from "../../../../../lib/libraryCatalog";
import { BIBLE_YEAR_TOTAL_DAYS } from "../../../../../lib/bibleYearProgress";

/**
 * /library/<id>/day/<n> - one day of a study guide. Only Bible in One Year is
 * served from here; devotional days live inside the study at
 * /devotionals/<id>?day=N, so other ids are forwarded there.
 */
export default function Page({ params }: { params: Promise<{ id: string; day: string }> }) {
  const { id, day } = use(params);
  const router = useRouter();
  const isBibleYear = isBibleYearStudyId(id);
  const dayNumber = Math.min(Math.max(Math.round(Number(day)) || 1, 1), BIBLE_YEAR_TOTAL_DAYS);

  useEffect(() => {
    if (!isBibleYear) router.replace(`/devotionals/${id}?day=${encodeURIComponent(day)}`);
  }, [isBibleYear, id, day, router]);

  if (!isBibleYear) return null;
  return <BibleYearDayPage dayNumber={dayNumber} />;
}
