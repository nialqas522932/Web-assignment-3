const documents = {
  phdStatement: 'https://web.uettaxila.edu.pk/Downloads/PGAdmissions/PhDAd/PhD%20Statement%20of%20Purpose%20Fall-2026.pdf',
  phdForm: 'https://web.uettaxila.edu.pk/Downloads/PGAdmissions/PhDAd/Application%20Form%20for%20PhD%20Admission%20Fall-2026.pdf',
  mscForm: 'https://web.uettaxila.edu.pk/Downloads/PGAdmissions/MScAd/Application%20Form%20for%20MSc%20Admission%20Fall-2026.pdf',
  prospectus: 'https://web.uettaxila.edu.pk/Downloads/PGAdmissions/Prospectus-PG-2026-onward.pdf',
  advertisement: 'https://web.uettaxila.edu.pk/Downloads/PGAdmissions/Notices/Full-PGSAdvertisement%20for%20Admission%20Fall-2026.pdf',
}

function DocumentRow({ href, children, date = '16-07-2026' }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noreferrer">{children}</a>
      <span className="doc-date">{date}</span>
    </li>
  )
}

function ApplicationForms() {
  return (
    <section className="application-section">
      <h2 className="section-title">Application Forms — Fall 2026</h2>

      <div className="form-block">
        <h3>PhD Section</h3>
        <ul className="doc-list list-unstyled">
          <DocumentRow href={documents.phdStatement}>PhD Statement of Purpose</DocumentRow>
          <DocumentRow href={documents.phdForm}>Application Form for PhD Admission Fall-2026</DocumentRow>
        </ul>
      </div>

      <div className="form-block">
        <h3>MSc Section</h3>
        <ul className="doc-list list-unstyled">
          <DocumentRow href={documents.mscForm}>Application Form for MSc Admission Fall-2026</DocumentRow>
        </ul>
      </div>

      <div className="form-block">
        <h3>MS Section</h3>
        <ul className="doc-list list-unstyled">
          <li><span>No separate MS application form is listed on the Fall 2026 admissions page.</span><span className="doc-date">—</span></li>
        </ul>
      </div>

      <div className="form-block">
        <h3>Prospectus and Eligibility</h3>
        <ul className="doc-list list-unstyled">
          <DocumentRow href={documents.prospectus}>Postgraduate Prospectus 2026</DocumentRow>
          <DocumentRow href={documents.advertisement}>Admission Advertisement and Eligibility Criteria Fall-2026</DocumentRow>
        </ul>
        <details className="eligibility-details">
          <summary>Fall 2026 eligibility summary (archived session)</summary>
          <ul className="list-unstyled mb-0">
            <li><strong>MSc/MS engineering:</strong> relevant PEC-recognized engineering degree or equivalent, normally 2.0/4.0 CGPA or 60% annual marks. The official advertisement lists program-specific routes for Engineering Management, computing, Mathematics/Physics, and Artificial Intelligence.</li>
            <li><strong>MSc/MS admission test:</strong> GRE/HAT General or equivalent HEC-accredited test at 50% or higher, or the equivalent UET test at 50% or higher.</li>
            <li><strong>PhD:</strong> relevant recognized Bachelor’s and Master’s degrees, normally 3.0/4.0 CGPA or 60% annual marks. Program-specific exceptions and additional courses are described in the advertisement.</li>
            <li><strong>PhD admission test:</strong> university equivalent test or GRE/HAT General at 60% or higher; a separate statement of purpose is required.</li>
          </ul>
        </details>
      </div>

      <p className="application-guidance">These are Fall 2026 documents. Check the official admissions page for current-session instructions. Eligibility and document requirements may vary by department and stage.</p>
    </section>
  )
}

export default ApplicationForms
