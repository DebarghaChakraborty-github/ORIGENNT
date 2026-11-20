"use client";

import { useEffect, useRef, useState } from "react";
import { useInsights } from "./InsightsProvider";

const CAT_LONG: Record<string, string> = {
  workforce: "Workforce Execution",
  ops: "Operational Systems",
  growth: "Growth Execution",
  framework: "Execution Framework",
  community: "Community Contribution",
};

const PAGE_URL = "https://origennt.com/insights.html";

/** #readerModal — article reader (was openReader / toggleReaderLike / shareArticle / progress-bar scroll handler). */
export default function ReaderModal() {
  const { readerArticle: a, liked, closeReader, toggleLike } = useInsights();
  const modalRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState("");
  const isLiked = a ? liked.has(a.id) : false;
  const likeCount = a ? a.likes + (isLiked ? 1 : 0) : 0;

  // openReader(): modal.scrollTop = 0
  useEffect(() => {
    if (a && modalRef.current) modalRef.current.scrollTop = 0;
  }, [a]);

  function onScroll() {
    const el = modalRef.current;
    const box = el?.querySelector(".reader-box");
    if (!el || !box) return;
    const total = box.scrollHeight - el.clientHeight;
    const pct = Math.min(100, (el.scrollTop / total) * 100);
    setProgress(Number.isNaN(pct) ? "" : pct + "%");
  }

  function share(platform: "wa" | "li") {
    if (!a) return;
    const text = encodeURIComponent('Read "' + a.title.replace(/<[^>]+>/g, "") + '" on ORIGENNT Insights: ' + PAGE_URL);
    if (platform === "wa") window.open("https://wa.me/?text=" + text, "_blank");
    else window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(PAGE_URL), "_blank");
  }

  return (
    <div
      className={"reader-modal" + (a ? " open" : "")}
      id="readerModal"
      ref={modalRef}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeReader();
      }}
      onScroll={onScroll}
    >
      <div className="reader-progress" id="readProgress" style={progress ? { width: progress } : undefined}></div>
      <button className="reader-close" id="readerClose" onClick={closeReader}>
        ×
      </button>
      <div className="reader-box">
        <img className="reader-hero-img" id="readerImg" src={a?.img} alt="" />
        <div className="reader-content">
          <div className="reader-eyebrow" id="readerEyebrow">
            {a && (
              <>
                <span className={`fc-tag ${a.cat}`}>{CAT_LONG[a.cat]}</span>
                <span className="fc-tag framework">{a.read}</span>
              </>
            )}
          </div>
          <h1 className="reader-h" id="readerH" dangerouslySetInnerHTML={{ __html: a ? a.title : "" }}></h1>
          <div className="reader-meta" id="readerMeta">
            {a && (
              <>
                <img
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginRight: "10px",
                  }}
                  src={a.avatar}
                  alt={a.author}
                />
                <span style={{ fontSize: "13px", color: "var(--gt)" }}>{a.author}</span>
                <span style={{ marginLeft: "16px", fontSize: "12px", color: "var(--gm)" }}>{a.date}</span>
                <span style={{ marginLeft: "auto", fontSize: "12px", color: "var(--gm)" }}>
                  {a.views.toLocaleString()} reads
                </span>
              </>
            )}
          </div>
          <div className="reader-body" id="readerBody" dangerouslySetInnerHTML={{ __html: a ? a.body : "" }}></div>
        </div>
        <div className="reader-engage">
          <button
            className={"re-like-btn" + (isLiked ? " liked" : "")}
            id="readerLike"
            onClick={() => a && toggleLike(a.id)}
          >
            {isLiked ? "♥" : "♡"} &nbsp;Like this insight &nbsp;<span id="readerLikeCount">{likeCount}</span>
          </button>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <span style={{ fontSize: "11px", color: "var(--gt)" }}>Share:</span>
            <button className="re-share" onClick={() => share("wa")}>
              WhatsApp
            </button>
            <button className="re-share" style={{ background: "var(--navy)" }} onClick={() => share("li")}>
              LinkedIn
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
