import Image from "next/image";
import Link from "next/link";
import { LinkButton } from "@/assets/buttons";
import { Card } from "@/assets/cards";
import ArrowUpRightIcon from "@/assets/icons/button-icon/arrow-up-right.svg";

const researchRoles = [
  { role: "author", title: "For Authors", description: "Publish with us in peer-reviewed open-access journals with a DOI and global visibility.", icon: "/cards/role-author-solid.svg" },
  { role: "reviewer", title: "For Reviewer", description: "Join our academic network and support trusted research.", icon: "/cards/role-reviewer-solid.svg" },
  { role: "editor", title: "For Editor", description: "Guide global research by shaping ethical peer review standards.", icon: "/cards/role-editor-solid.svg" },
] as const;

const roleToneClass = {
  author: "ui-card-authorSoft",
  reviewer: "ui-card-reviewerSolid",
  editor: "ui-card-editorSolid",
};

const subjectAreas = [
  { label: "Physical & Chemical Science", icon: "/home-feature-assets/category-physical-chemical.svg" },
  { label: "Business & Technology", icon: "/home-feature-assets/category-business-technology.svg" },
  { label: "Life Science", icon: "/home-feature-assets/category-life-science.svg" },
  { label: "Medical Science", icon: "/home-feature-assets/category-medical-science.svg" },
];

export default function OpenKnowledgeInvitation() {
  return (
    <section className="open-knowledge-section" aria-labelledby="open-knowledge-subject-title">
      <div className="open-knowledge-content">
        <div className="open-knowledge-subjectBlock">
          <p className="open-knowledge-eyebrow">Feature Journal</p>
          <div className="open-knowledge-subjectHeading">
            <h2 id="open-knowledge-subject-title">Discover Journals by Subject Area</h2>
            <p>Explore journals across disciplines and find a publication that matches your research focus.</p>
          </div>
          <div className="open-knowledge-subjectGrid" aria-label="Journal subject areas">
            {subjectAreas.map(({ icon, label }) => (
              <Card
                as="article"
                className="ui-card-baseCard ui-card-baseCardOutlined open-knowledge-subjectCard"
                key={label}
                padding="none"
                radius="md"
                variant="plain"
              >
                <Link
                  aria-label={`Browse ${label} journals`}
                  className="open-knowledge-subjectLink"
                  href="/journals"
                >
                  <span className="open-knowledge-subjectIcon" aria-hidden="true">
                    <Image src={icon} width={26} height={26} alt="" />
                  </span>
                  <span>{label}</span>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        <div className="open-knowledge-roles" aria-labelledby="open-knowledge-title">
          <div className="open-knowledge-heading">
            <h2 className="open-knowledge-title" id="open-knowledge-title">
              A Publishing Experience for Every Role
            </h2>
            <p className="open-knowledge-intro">
              Whether you&apos;re submitting research, managing a journal, or reviewing manuscripts,
              find the tools and information you need.
            </p>
          </div>
          <div className="open-knowledge-grid">
            {researchRoles.map(({ description, icon, role, title }) => (
              <Card
                as="article"
                className={`ui-card-researchRoleCard ${roleToneClass[role]} open-knowledge-card`}
                key={role}
                padding="none"
                radius="lg"
                variant="plain"
              >
                <span className="ui-card-researchRoleIconBadge">
                  <Image src={icon} width={24} height={24} alt="" />
                </span>
                <h3 className="ui-card-researchRoleTitle">{title}</h3>
                <p className="ui-card-researchRoleDescription">{description}</p>
                <LinkButton
                  arrowAnimation
                  className="ui-card-researchRoleAction"
                  endIcon={<Image src={ArrowUpRightIcon} width={14} height={14} alt="" />}
                  href="/about#roles"
                  size="sm"
                  variant="text"
                >
                  Know More
                </LinkButton>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
