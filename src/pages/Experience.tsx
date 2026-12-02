import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { SiteShell } from "@/components/SiteShell";
import { PageHeading } from "@/components/PageHeading";
import { cvDownloads, entries, type CVEntry } from "@/data/cv";
import { MOBILE_QUERY, useMediaQuery } from "@/hooks/use-media-query";
import "./collection-views.css";

const companyOf = (title: string) => title.split(" | ")[0];
const roleOf = (title: string) => title.split(" | ").slice(1).join(" | ");
const companyHeadingId = (company: string) => `company-${company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

const RoleBody = ({ role, highlights }: { role: CVEntry; highlights: CVEntry[] }) => (
  <>
    {role.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    {role.bullets && <ul className="experience-bullets">{role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}
    {highlights.filter(highlight => highlight.roleId === role.id).map(highlight => (
      <section key={highlight.id} id={highlight.id} className="experience-highlight" aria-labelledby={`title-${highlight.id}`}>
        <h3 id={`title-${highlight.id}`}>{highlight.title}</h3>
        {highlight.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </section>
    ))}
  </>
);

const Experience = () => {
  const { search, key } = useLocation();
  // Typed or restored hash changes all share the key "default", so the query tells them apart.
  const navigationKey = `${key}${search}`;
  const selectedId = new URLSearchParams(search).get("entry");
  const roles = entries.filter(entry => entry.section === "experience");
  const highlights = entries.filter(entry => entry.section === "work");
  const selectedHighlight = highlights.find(entry => entry.id === selectedId);
  const selectedRole = roles.find(entry => entry.id === (selectedHighlight?.roleId ?? selectedId)) ?? roles[0];
  const companies = Array.from(new Set(roles.map(role => companyOf(role.title))));
  const selectedCompany = companyOf(selectedRole.title);
  const companyRoles = roles.filter(role => companyOf(role.title) === selectedCompany);
  const scrollTargetId = selectedHighlight?.roleId === selectedRole.id ? selectedHighlight.id : selectedRole.id;

  const mobile = useMediaQuery(MOBILE_QUERY);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeRoleId, setActiveRoleId] = useState(selectedRole.id);
  // Roles the visitor opened or closed since the last navigation. Each navigation opens
  // its linked role in the same render, so the route scroll can reach it.
  const [disclosures, setDisclosures] = useState<{ navigationKey: string; open: Set<string> }>(() => ({ navigationKey, open: new Set([selectedRole.id]) }));
  const openRoleIds = disclosures.navigationKey === navigationKey ? disclosures.open : new Set(disclosures.open).add(selectedRole.id);
  const toggleRole = (id: string, open: boolean) => {
    if (openRoleIds.has(id) === open) return;
    const next = new Set(openRoleIds);
    if (open) next.add(id); else next.delete(id);
    setDisclosures({ navigationKey, open: next });
  };

  useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    setActiveRoleId(selectedRole.id);
    const target = box.querySelector<HTMLElement>(`[id="${scrollTargetId}"]`);
    const top = target ? target.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop : 0;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  }, [selectedRole.id, scrollTargetId]);

  const updateActiveRole = () => {
    const box = scrollRef.current;
    if (!box) return;
    const sections = Array.from(box.querySelectorAll<HTMLElement>("[data-role-section]"));
    const boxTop = box.getBoundingClientRect().top;
    const atBottom = box.scrollTop + box.clientHeight >= box.scrollHeight - 2;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top - boxTop <= 32) current = section;
    }
    if (atBottom && box.scrollTop > 0) current = sections[sections.length - 1];
    if (current) setActiveRoleId(current.id);
  };

  return (
    <SiteShell>
      <section className="collection-view experience-view" aria-labelledby="experience-title">
        <PageHeading className="collection-heading" id="experience-title" title="Experience" description="What I do at ServiceNow, and what I did before that." />
        {mobile ? (
          <div className="experience-mobile">
            {companies.map(company => (
              <section key={company} className="experience-mobile-company" aria-labelledby={companyHeadingId(company)}>
                <h2 id={companyHeadingId(company)}>{company}</h2>
                {roles.filter(role => companyOf(role.title) === company).map(role => (
                  <details key={role.id} id={role.id} className="experience-disclosure" open={openRoleIds.has(role.id)} onToggle={event => toggleRole(role.id, event.currentTarget.open)}>
                    <summary>
                      <span className="experience-disclosure-heading">
                        <span className="collection-index-description">{roleOf(role.title)}</span>
                        <span className="collection-index-meta">{role.context}</span>
                      </span>
                      <ChevronDown className="experience-disclosure-icon" size={18} aria-hidden="true" />
                    </summary>
                    <div className="experience-disclosure-body experience-role"><RoleBody role={role} highlights={highlights} /></div>
                  </details>
                ))}
              </section>
            ))}
          </div>
        ) : (
        <div className="collection-layout">
          <nav className="collection-index experience-index" aria-label="Roles">
            <ul>
              {companies.map(company => {
                const rolesAtCompany = roles.filter(role => companyOf(role.title) === company);
                return (
                  <li key={company}>
                    <Link className="experience-company" to={`/experience?entry=${rolesAtCompany[0].id}`} aria-current={company === selectedCompany ? "page" : undefined}>
                      {company}
                    </Link>
                    <ul className="experience-roles">
                      {rolesAtCompany.map(role => (
                        <li key={role.id}>
                          <Link to={`/experience?entry=${role.id}`} aria-current={company === selectedCompany && role.id === activeRoleId ? "true" : undefined}>
                            <span className="collection-index-description">{roleOf(role.title)}</span>
                            <span className="collection-index-meta">{role.context}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="collection-detail">
            <div ref={scrollRef} className="experience-scroll" role="region" tabIndex={0} aria-label={`${selectedCompany} roles`} onScroll={updateActiveRole}>
              {companyRoles.map(role => (
                <article key={role.id} id={role.id} data-role-section className="collection-article experience-role" aria-labelledby={`title-${role.id}`}>
                  <p className="article-context">{role.context}</p>
                  <h2 id={`title-${role.id}`}>{roleOf(role.title)}</h2>
                  <RoleBody role={role} highlights={highlights} />
                </article>
              ))}
            </div>
          </div>
        </div>
        )}
        <div className="collection-footer collection-links">
          <a className="text-link" href={cvDownloads.pdf} download>CV (PDF) <span aria-hidden="true">↓</span></a>
          <Link className="text-link" to="/cv?section=qualifications">Courses & credentials</Link>
          <Link className="text-link" to="/cv">View full CV</Link>
        </div>
      </section>
    </SiteShell>
  );
};

export default Experience;
