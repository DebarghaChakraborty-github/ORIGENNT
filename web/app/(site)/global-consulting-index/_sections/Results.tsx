import GciReportPanel from "../_components/GciReportPanel";
import GciScorePanel from "../_components/GciScorePanel";
// RESULTS — intelligence workspace
export default function Results() {
  return (
    <section className="section paper" id="gci-results">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-kicker">Your intelligence workspace</div>
            <h2>
              From raw evidence
              <br />
              to useful decisions.
            </h2>
            <p className="section-intro">
              Run a structured readiness assessment, generate practical improvement actions, and research company and
              industry evidence through free public sources. No API key, paid AI service, ranking or backend is used.
            </p>
          </div>
          <div className="gci-live-status">
            <i></i> Evidence-first workflow
          </div>
        </div>
        <div className="gci-results-grid">
          <GciScorePanel />
          <GciReportPanel />
        </div>
      </div>
    </section>
  );
}
