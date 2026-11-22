import FcxExperience from "../FcxExperience";

// THE CIRCLE, IN MOTION (interactive orbit)
export default function Experience() {
  return (
    <section aria-labelledby="fcx-title" className="fc-section fc-section-paper fcx-section" id="fc-experience">
      <div className="container">
        <div className="fc-section-head fcx-section-head">
          <span className="fc-kicker">The Circle, in motion</span>
          <h2 id="fcx-title">One room. Four ways to move forward.</h2>
          <p>
            Choose a point on the Circle to explore how a focused peer room can change the quality of a business
            conversation.
          </p>
        </div>
        <FcxExperience />
      </div>
    </section>
  );
}
