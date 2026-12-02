import Image from "next/image";
import Button from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import AccordionItem from "../../components/ui/AccordionItem";

const journalExamples = [
  { title: "Journal of Agriculture and Livestock Farming", issn: "0022-2836", reviewTime: "14 Days", indexedIn: "PubMed, Scopus, and Web of Science" },
  { title: "Journal of Artificial Intelligence and Robotics", issn: "2688-1234", reviewTime: "21 Days", indexedIn: "Scopus and DOAJ" },
];

const roles = [
  { role: "author", title: "For Authors", description: "Publish with us in peer-reviewed open-access journals with a DOI and global visibility.", icon: "/cards/role-author-solid.svg", toneClass: "ui-card-authorSolid" },
  { role: "reviewer", title: "For Reviewer", description: "Join our academic network and support trusted research.", icon: "/cards/role-reviewer-solid.svg", toneClass: "ui-card-reviewerSolid" },
  { role: "editor", title: "For Editor", description: "Guide global research by shaping ethical peer review standards.", icon: "/cards/role-editor-solid.svg", toneClass: "ui-card-editorSolid" },
];

export default function CardPreviewPage() {
  return (
    <main className="cards-preview-page">
      <header className="cards-preview-header">
        <p className="cards-preview-eyebrow">Reseapro Journals · UI library</p>
        <h1>Universal card component</h1>
        <p>Every example below uses the shared Card shell with page-owned content.</p>
      </header>

      <section className="cards-preview-section">
        <h2>Journal cards</h2>
        <div className="cards-preview-journalGrid">
          {journalExamples.map((journal) => (
            <Card key={journal.issn} className="ui-card-journalCard">
              <div className="ui-card-journalMedia">
                <div className="ui-card-journalDesktopArtwork"><Image src="/cards/journal-cover-desktop.png" alt={`${journal.title} cover`} fill sizes="411px" unoptimized /></div>
                <div className="ui-card-journalMobileArtwork"><div className="ui-card-journalMobileImageLayer"><Image src="/cards/journal-cover-mobile.png" alt="" fill sizes="100vw" unoptimized /></div></div>
              </div>
              <div className="ui-card-journalContent">
                <div className="ui-card-journalTitleGroup"><h3 className="ui-card-journalTitle">{journal.title}</h3><p className="ui-card-journalIssn">ISSN : {journal.issn}</p></div>
                <div className="ui-card-journalMetrics">
                  <div className="ui-card-journalMetric"><Image src="/cards/journal-clock-desktop.svg" width={20} height={20} alt="" /><span>Average Review Time : {journal.reviewTime}</span></div>
                  <div className="ui-card-journalMetric"><Image src="/cards/journal-index-desktop.svg" width={20} height={20} alt="" /><span>Indexed in {journal.indexedIn}</span></div>
                </div>
                <Button className="ui-card-journalAction" variant="primary" size="card" fullWidth href="#journal" arrowAnimation endIcon={<Image src="/cards/journal-arrow-desktop.svg" width={20} height={20} alt="" />}>View Journal</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="cards-preview-section">
        <h2>Role cards</h2>
        <div className="cards-preview-roleGrid">
          {roles.map((role) => {
            const title = role.role === "author" ? "Authors" : role.role === "editor" ? "Editors" : "Reviewers";
            const description = role.role === "author"
              ? "Submit your research, track your manuscript, and navigate publication workflows with confidence."
              : role.role === "editor"
                ? "Manage submissions, support editorial workflows, and maintain publishing standards across journals."
                : "Contribute your expertise and help strengthen published research through thorough, fair peer evaluation.";
            return (
              <Card key={role.role} className="ui-card-roleCard">
                <span className="ui-card-roleIconBadge"><Image src={`/cards/role-${role.role}-card.svg`} width={24} height={24} alt="" /></span>
                <h3 className="ui-card-roleTitle">{title}</h3>
                <p className="ui-card-roleDescription">{description}</p>
                <Button className="ui-card-roleAction" variant="primary" size="card" fullWidth href={`#${role.role}`} arrowAnimation endIcon={<Image src={`/cards/role-${role.role}-card-arrow.svg`} width={20} height={20} alt="" />}>For {role.role[0].toUpperCase() + role.role.slice(1)}</Button>
              </Card>
            );
          })}
        </div>
        <div className="cards-preview-promoGrid">
          {roles.flatMap((role) => ["solid", "soft"].map((tone) => {
            const isSoft = tone === "soft";
            return (
              <Card key={`${role.role}-${tone}`} variant="none" className={`ui-card-researchRoleCard ${role.toneClass.replace("Solid", isSoft ? "Soft" : "Solid")}`}>
                <span className="ui-card-researchRoleIconBadge"><Image src={`/cards/role-${role.role}-${tone}.svg`} width={24} height={24} alt="" /></span>
                <h3 className="ui-card-researchRoleTitle">{role.title}</h3>
                <p className="ui-card-researchRoleDescription">{role.description}</p>
                <Button className="ui-card-researchRoleAction" variant="text" size="sm" href={`#${role.role}`} arrowAnimation endIcon={<Image src={`/cards/role-${role.role}-${tone}-arrow.svg`} width={14} height={14} alt="" />}>Know More</Button>
              </Card>
            );
          }))}
        </div>
      </section>

      <section className="cards-preview-section">
        <h2>Testimonial, form, and contact cards</h2>
        <div className="cards-preview-detailGrid">
          <Card className="ui-card-testimonialCard">
            <Image className="ui-card-testimonialAvatar" src="/cards/testimonial-avatar.png" width={40} height={40} alt="" unoptimized />
            <blockquote className="ui-card-testimonialQuote">Donec auctor ligula sit amet mauris tincidunt, et viverra libero congue. Morbi vehicula interdum felis, non euismod felis auctor non.</blockquote>
            <div className="ui-card-testimonialDivider" />
            <div className="ui-card-testimonialAuthorRow">
              <div className="ui-card-testimonialIdentity"><p className="ui-card-testimonialName">Lorem Ipsum</p><p className="ui-card-testimonialHandle">@loremipsumtext</p></div>
              <Image src="/cards/testimonial-rating.svg" width={78} height={13} alt="Rated 5 out of 5 stars" />
            </div>
          </Card>
          <Card as="section" variant="none" className="ui-card-formCard">
            <header className="ui-card-formCardHeader"><h2>Get your paper publish today!</h2><p>Please fill out the form below and our team will get back to you shortly.</p></header>
            <div className="ui-card-formCardContent">
              <div className="cards-preview-formFields">
                <label>Your Name<input placeholder="Enter full name" /></label>
                <label>Affiliation<input placeholder="Enter" /></label>
                <label>Email<input placeholder="Enter" /></label>
                <label>Phone Number<input placeholder="111-222-3333" /></label>
                <label className="cards-preview-fullWidth">Subject<input placeholder="Select" /></label>
                <label className="cards-preview-fullWidth">Manuscript File<input placeholder="Choose a file or drag & drop it here." /></label>
              </div>
            </div>
          </Card>
          <Card variant="none" className="ui-card-collaborationCard">
            <span className="ui-card-collaborationIconBadge"><Image src="/cards/contact-location.svg" width={22} height={22} alt="" /></span>
            <h2 className="ui-card-collaborationTitle">Reseapro Journal Address</h2>
            <p className="ui-card-collaborationAddress">Unit No - DCB-401, 4th Floor, DLF Cyber City, Chandaka Industrial Estate, Patia, Bhubaneswar-751024, Odisha, India</p>
            <Button className="ui-card-collaborationAction" variant="primary" size="card" href="#directions" arrowAnimation endIcon={<Image src="/cards/contact-arrow.svg" width={20} height={20} alt="" />}>Get Direction</Button>
          </Card>
        </div>
      </section>

      <section className="cards-preview-section">
        <h2>Expandable FAQ card</h2>
        <AccordionItem title="What ethical responsibilities do authors have when submitting a manuscript?">
          <p>Authors must ensure that submissions are original, accurate, and compliant with the relevant journal guidelines. They should acknowledge sources, report findings honestly, disclose conflicts of interest, and obtain required approvals before submitting their research.</p>
        </AccordionItem>
      </section>
    </main>
  );
}
