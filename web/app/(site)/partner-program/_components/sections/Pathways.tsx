// PARTNERSHIP PATHWAYS (data-pathway links preselect the form pathway)
export default function Pathways() {
  return (
    <section className="section dark" id="pathways">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-kicker">ORIGENNT Partner Network</div>
            <h2>
              Five ways to
              <br />
              create shared value.
            </h2>
          </div>
          <p className="section-intro">
            A B2B network for business consulting, talent solutions, capability development and implementation. Each
            relationship is assessed against organisational fit, a defined contribution and a written commercial
            framework.
          </p>
        </div>
        <div className="partner-grid partner-grid-premium partner-grid-five">
          <article className="neo-dark partner-card partner-card-photo">
            <div className="pathway-photo">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="Business professionals discussing a client opportunity"
                loading="lazy"
              />
            </div>
            <div className="pathway-body">
              <h3>Business Referral Partner</h3>
              <p>
                Introduces qualified organisations seeking management consulting, talent solutions, workforce
                development or implementation support. ORIGENNT manages qualification, proposal development, commercial
                approval and client delivery.
              </p>
              <a href="#apply" data-pathway="Business Referral Partner">
                Propose a referral relationship <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="neo-dark partner-card partner-card-photo">
            <div className="pathway-photo">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85"
                alt="Consultants reviewing a project plan and delivery documents"
                loading="lazy"
              />
            </div>
            <div className="pathway-body">
              <h3>{"Professional & Delivery Partner"}</h3>
              <p>
                Established consulting and specialist service firms contribute defined expertise to client engagements
                under agreed scopes, delivery milestones, fees and quality standards.
              </p>
              <a href="#apply" data-pathway="Professional & Delivery Partner">
                Discuss delivery collaboration <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="neo-dark partner-card partner-card-photo">
            <div className="pathway-photo">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85"
                alt="Educational institution campus representing institutional collaboration"
                loading="lazy"
              />
            </div>
            <div className="pathway-body">
              <h3>{"Institutional & Ecosystem Partner"}</h3>
              <p>
                Institutions, incubators, associations and ecosystem organisations collaborate on employability,
                training, startup support, talent development and consulting initiatives.
              </p>
              <a href="#apply" data-pathway="Institutional & Ecosystem Partner">
                Explore institutional collaboration <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="neo-dark partner-card partner-card-photo">
            <div className="pathway-photo">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85"
                alt="Technology and analytics workspace"
                loading="lazy"
              />
            </div>
            <div className="pathway-body">
              <h3>{"Technology, Research & Implementation Partner"}</h3>
              <p>
                Technology firms and specialist agencies support approved analytics, automation, workforce planning,
                assessment, research and implementation engagements.
              </p>
              <a href="#apply" data-pathway="Technology, Research & Implementation Partner">
                Discuss a technical engagement <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="neo-dark partner-card partner-card-photo">
            <div className="pathway-photo">
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85"
                alt="Corporate partners discussing regional business development"
                loading="lazy"
              />
            </div>
            <div className="pathway-body">
              <h3>{"Channel & Regional Partner"}</h3>
              <p>
                Qualified sector and regional organisations develop client pipelines and business relationships in
                agreed markets, with any representation authority expressly documented.
              </p>
              <a href="#apply" data-pathway="Channel & Regional Partner">
                Explore market development <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
