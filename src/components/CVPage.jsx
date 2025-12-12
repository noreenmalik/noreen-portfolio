import React, { forwardRef } from 'react';
const CVPage = forwardRef(({ profile }, ref) => {
  return (
    <div ref={ref} className="cv-page">
      <header className="header">
        <div>
          <div className="name">{profile.name}</div>
          <div className="title">{profile.title}</div>
        </div>
        <div className="contact">
          <div>{profile.contact.phone}</div>
          <div>{profile.contact.email}</div>
          <div>{profile.contact.location}</div>
          <div>{profile.contact.linkedin} • {profile.contact.github}</div>
        </div>
      </header>
      <hr />
      <section>
        <h4 className="section-title">Professional Summary</h4>
        <p>{profile.summary}</p>
      </section>
      <div className="clearfix">
        <div className="left-col">
          <section>
            <h4 className="section-title">Experience</h4>
            {profile.experience.map((exp, idx) => (
              <div key={idx} style={{marginBottom:12}}>
                <div style={{fontWeight:700}}>{exp.company} — <span style={{fontWeight:600}}>{exp.role}</span></div>
                <div style={{fontSize:12,color:'#666'}}>{exp.location} • {exp.period}</div>
                <ul>
                  {exp.bullets.map((b,i)=> <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </section>
          <section>
            <h4 className="section-title">Education</h4>
            {profile.education.map((e,i)=>(
              <div key={i}>
                <div style={{fontWeight:700}}>{e.degree}</div>
                <div style={{fontSize:12,color:'#666'}}>{e.institution} • {e.period}</div>
              </div>
            ))}
          </section>
        </div>
        <aside className="right-col">
          <section>
            <h4 className="section-title">Skills</h4>
            <ul>
              {profile.skills.map((s,i)=>(<li key={i}><strong>{s.name}</strong> — {s.level}</li>))}
            </ul>
          </section>
          <section>
            <h4 className="section-title">Certifications</h4>
            <ul>
              {profile.certifications.map((c,i)=>(<li key={i}>{c}</li>))}
            </ul>
          </section>
          <section>
            <h4 className="section-title">Languages</h4>
            <ul>
              {profile.languages.map((l,i)=>(<li key={i}>{l}</li>))}
            </ul>
          </section>
        </aside>
      </div>
      <footer style={{marginTop:20,fontSize:12,color:'#666'}}>Portfolio: {profile.contact.portfolio}</footer>
    </div>
  );
});
export default CVPage;
