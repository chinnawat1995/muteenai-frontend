import { useEffect, useState } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";
import { useReader } from "@/hooks/useReaders";
import { StatusBar } from "@/components/shared/StatusBar";
import { cn } from "@/utils/cn";

function formatElapsed(seconds: number) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

const CAPTION = '"ไพ่ใบนี้บอกว่าช่วงนี้การงานของคุณกำลังจะเปลี่ยนแปลงในทางที่ดี..."';

export function LiveCallPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { readerId } = useParams({ from: "/call/$readerId" });
  const { data: reader } = useReader(readerId);

  const [elapsed, setElapsed] = useState(0);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  // call timer counts up (stubbed — no real video SDK in v1)
  useEffect(() => {
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className="relative flex h-full flex-col"
      style={{ background: "linear-gradient(160deg,#3a2d6b,#1b1538)" }}
    >
      {/* full-bleed reader video placeholder */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(160deg,#5a4a8f,#2a2150 70%)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[55%]"
        style={{ background: "linear-gradient(180deg,transparent,rgba(13,10,28,0.7))" }}
      />

      {/* top overlay */}
      <StatusBar className="relative z-10" />
      <div className="relative z-10 mx-3.5 mt-2 flex items-center justify-between">
        <div className="flex items-center gap-1.75 rounded-full bg-black/40 px-3 py-1.5">
          <span className="bg-danger h-2 w-2 animate-pulse rounded-full" />
          <span className="text-xs font-semibold text-white">
            {t("call.live", { name: reader?.name ?? "" })}
          </span>
        </div>
        <div className="text-gold-light rounded-full bg-black/40 px-3 py-1.5 text-xs font-bold">
          {formatElapsed(elapsed)}
        </div>
      </div>

      {/* self facecam PIP */}
      <div
        className="absolute top-20 right-3.5 z-20 flex h-28.5 w-21 items-end justify-center rounded-2xl border-2
          border-white/80 pb-1.5 text-[10px] text-white shadow-[0_6px_16px_rgba(0,0,0,0.4)]"
        style={{ background: "linear-gradient(160deg,#e8943a,#b5485a)" }}
      >
        {camOn ? t("call.selfCam") : <VideoOff size={20} />}
      </div>

      <div className="flex-1" />

      {/* caption pill */}
      <div
        className="relative z-10 mx-4 mb-3.5 rounded-2xl bg-[#0d0a1c]/55 px-3.5 py-2.75 text-[13px] leading-normal
          text-[#e7e3f0]"
      >
        {CAPTION}
      </div>

      {/* controls */}
      <div className="relative z-10 flex items-center justify-center gap-4.5 px-5 pb-6">
        <button
          onClick={() => setMicOn((v) => !v)}
          aria-label="ไมโครโฟน"
          className={cn(
            "flex h-13 w-13 items-center justify-center rounded-full border-[1.5px] text-white",
            micOn ? "border-white/50 bg-white/15" : "text-night border-white bg-white/85",
          )}
        >
          {micOn ? <Mic size={20} /> : <MicOff size={20} />}
        </button>
        <button
          onClick={() => setCamOn((v) => !v)}
          aria-label="กล้อง"
          className={cn(
            "flex h-13 w-13 items-center justify-center rounded-full border-[1.5px] text-white",
            camOn ? "border-white/50 bg-white/15" : "text-night border-white bg-white/85",
          )}
        >
          {camOn ? <Video size={20} /> : <VideoOff size={20} />}
        </button>
        <button
          onClick={() => navigate({ to: "/readers" })}
          aria-label="วางสาย"
          className="bg-danger flex h-16 w-16 items-center justify-center rounded-full text-white
            shadow-[0_8px_22px_rgba(232,69,69,0.5)]"
        >
          <PhoneOff size={24} />
        </button>
      </div>
    </div>
  );
}
