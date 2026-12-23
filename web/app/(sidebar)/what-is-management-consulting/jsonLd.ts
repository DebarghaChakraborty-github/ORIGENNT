export const jsonLd = String.raw`    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://origennt.com/#organization",
          "name": "ORIGENNT Private Limited",
          "url": "https://origennt.com/",
          "email": "origennt@gmail.com",
          "foundingDate": "2025-11-25",
          "founders": [{"@type":"Person","name":"Asis Mohapatra"},{"@type":"Person","name":"Debargha Chakraborty"}],
          "address": {"@type":"PostalAddress","addressLocality":"Bhubaneswar","addressRegion":"Odisha","addressCountry":"IN"}
        },
        {
          "@type": "WebPage",
          "@id": "https://origennt.com/management-consulting.html#webpage",
          "url": "https://origennt.com/management-consulting.html",
          "name": "What Is Management Consulting? | ORIGENNT",
          "description": "Management consulting is outside expertise brought in to diagnose, design, and deliver a fix for a specific business problem.",
          "isPartOf": {"@id": "https://origennt.com/#website"},
          "about": {"@id": "https://origennt.com/management-consulting.html#service"},
          "speakable": {"@type": "SpeakableSpecification", "cssSelector": [".def-strip-text", ".takeaway-list"]}
        },
        {
          "@type": "DefinedTerm",
          "name": "Management Consulting",
          "description": "Independent, outside expertise brought in to solve a defined business problem through a structured engagement with a diagnostic phase, a design phase, and an implementation phase — as distinct from a permanent hire or an open-ended advisory retainer.",
          "inDefinedTermSet": "https://origennt.com/management-consulting.html"
        },
        {
          "@type": "Service",
          "@id": "https://origennt.com/management-consulting.html#service",
          "serviceType": "Management Consulting",
          "provider": {"@id": "https://origennt.com/#organization"},
          "areaServed": {"@type":"State","name":"Odisha"},
          "audience": {"@type":"BusinessAudience","audienceType":"Startups, SMEs, and enterprises"},
          "description": "Strategic, organisational, operational, and change management advisory for startups, SMEs, and enterprises — diagnosis through implementation.",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Management Consulting Disciplines",
            "itemListElement": [
              {"@type":"Offer","itemOffered":{"@type":"Service","name":"Strategy & Transformation"}},
              {"@type":"Offer","itemOffered":{"@type":"Service","name":"Organisation Design"}},
              {"@type":"Offer","itemOffered":{"@type":"Service","name":"Change Management"}},
              {"@type":"Offer","itemOffered":{"@type":"Service","name":"Financial & Operational Advisory"}},
              {"@type":"Offer","itemOffered":{"@type":"Service","name":"Market Entry & Growth Strategy"}},
              {"@type":"Offer","itemOffered":{"@type":"Service","name":"Process & Performance Improvement"}}
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type":"ListItem","position":1,"name":"Home","item":"https://origennt.com/"},
            {"@type":"ListItem","position":2,"name":"Management Consulting","item":"https://origennt.com/management-consulting.html"}
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {"@type":"Question","name":"How is management consulting different from hiring an HR consultant or a recruiter?","acceptedAnswer":{"@type":"Answer","text":"Recruitment and HR outsourcing solve a people-supply problem — filling roles, running payroll, managing compliance. Management consulting solves a business-design problem — is the strategy right, is the structure right, is the process right. ORIGENNT runs both practices, but they are separate engagements with separate scopes."}},
            {"@type":"Question","name":"Do management consultants only work with large companies?","acceptedAnswer":{"@type":"Answer","text":"No. Most management consulting engagements are with startups and SMEs facing a specific growth, structure, or operational problem. The method scales down to the size of the business and the scope of the problem."}},
            {"@type":"Question","name":"How long does a management consulting engagement take?","acceptedAnswer":{"@type":"Answer","text":"It depends on scope. A focused strategy review can run four to six weeks. An organisation-wide restructuring with change management can run several months. The timeline is defined during the diagnostic phase, before any commercial commitment."}},
            {"@type":"Question","name":"What does a management consulting engagement cost?","acceptedAnswer":{"@type":"Answer","text":"Every engagement is scoped individually based on the problem rather than sold off a fixed price list, since a short diagnostic and a multi-month transformation programme are different products. A written proposal with fees follows the initial conversation."}},
            {"@type":"Question","name":"What do you need to get started with a management consultant?","acceptedAnswer":{"@type":"Answer","text":"A short initial call to understand the problem, followed — if it is a fit — by a scoping conversation with the relevant stakeholders. The first conversation carries no cost or commitment."}}
          ]
        }
      ]
    }
    `;
