"use client";

import { useEffect, useState } from "react";
import { getDailyPhrase, getMoscowDay } from "@/lib/daily-phrase";

const minuteMs = 60_000;

export function DailyPhrase({ initialDay }: { initialDay: number }) {
  const [day, setDay] = useState(initialDay);

  useEffect(() => {
    let timer: number | undefined;

    function syncDay() {
      window.clearTimeout(timer);
      const now = Date.now();
      setDay(getMoscowDay(now));
      timer = window.setTimeout(syncDay, minuteMs - now % minuteMs);
    }

    syncDay();
    document.addEventListener("visibilitychange", syncDay);
    window.addEventListener("pageshow", syncDay);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", syncDay);
      window.removeEventListener("pageshow", syncDay);
    };
  }, []);

  const [first, second, third] = getDailyPhrase(day);

  return (
    <p className="daily-phrase" key={day}>
      <span>{first}</span>{" "}
      <span>{second}</span>{" "}
      <em>{third}</em>
    </p>
  );
}
