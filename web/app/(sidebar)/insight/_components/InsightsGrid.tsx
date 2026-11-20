"use client";

import { useInsights } from "./InsightsProvider";

const CAT_SHORT: Record<string, string> = {
  workforce: "Workforce",
  ops: "Operational",
  growth: "Growth",
  framework: "Framework",
  community: "Community",
};

/** #insightsGrid + Load More (was renderGrid / toggleLike / loadMore). */
export default function InsightsGrid() {
  const { filtered, visibleCount, liked, openReader, toggleLike, loadMore } = useInsights();
  const slice = filtered.slice(0, visibleCount);
  return (
    <>
      <div className="insights-grid" id="insightsGrid">
        {slice.map((a) => {
          const isLiked = liked.has(a.id);
          return (
            <div className="ins-card" data-id={a.id} key={a.id} onClick={() => openReader(a.id)}>
              <img className="ins-card-img" src={a.img} alt={a.title.replace(/<[^>]+>/g, "")} />
              <div className="ins-tags">
                <span className={`ins-tag ${a.cat}`}>{CAT_SHORT[a.cat]}</span>
              </div>
              <div className="ins-h" dangerouslySetInnerHTML={{ __html: a.title }}></div>
              <div className="ins-desc" dangerouslySetInnerHTML={{ __html: a.desc }}></div>
              <div className="ins-footer">
                <div className="ins-author">
                  <img className="ins-avatar" src={a.avatar} alt={a.author} />
                  <div>
                    <div className="ins-author-name">{a.author}</div>
                    <div className="ins-read">
                      {a.read} · {a.date}
                    </div>
                  </div>
                </div>
                <div className="ins-engagement">
                  <span
                    className={"ins-like" + (isLiked ? " liked" : "")}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(a.id);
                    }}
                  >
                    <span className="ins-like-ico">{isLiked ? "♥" : "♡"}</span>
                    <span>{a.likes + (isLiked ? 1 : 0)}</span>
                  </span>
                  <button className="ins-btn">Read →</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="load-more-wrap">
        <button
          className="load-more-btn"
          id="loadMoreBtn"
          style={{ display: filtered.length > visibleCount ? "inline-block" : "none" }}
          onClick={loadMore}
        >
          Load More Insights
        </button>
      </div>
    </>
  );
}
