import { useState } from 'react'
import NoticeSection from './NoticeSection'
import { noticeTypes } from '../data/admissionNotices'

const sectionTitles = {
  'Selected Candidates': 'List of Selected Candidates for Admission',
  'Interview Eligible': 'List of Eligible Candidates for Interview',
  'Entry Test Eligible': 'List of Eligible Candidates for Entry Test',
}

function ArchivedNotices({ notices, year, setYear, session, setSession, availableYears, availableSessions, hasActiveFilters }) {
  const [manuallyOpened, setManuallyOpened] = useState(false)
  const expanded = manuallyOpened || hasActiveFilters

  return (
    <section className="notices archived">
      <h2 className="section-title">Archived Notices — Fall-2026</h2>
      <details open={expanded} onToggle={(event) => {
        if (!hasActiveFilters) setManuallyOpened(event.currentTarget.open)
      }}>
        <summary>Show archived notices</summary>
        <div className="filter-bar archive-filter-bar d-flex flex-wrap">
          <label className="visually-hidden" htmlFor="archiveSession">Filter by admission session</label>
          <select className="form-control" id="archiveSession" value={session} onChange={(event) => setSession(event.target.value)} aria-label="Filter archive by session">
            <option value="all">All Sessions</option>
            {availableSessions.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <label className="visually-hidden" htmlFor="archiveYear">Filter by year</label>
          <select className="form-control" id="archiveYear" value={year} onChange={(event) => setYear(event.target.value)} aria-label="Filter archive by year">
            <option value="all">All Years</option>
            {availableYears.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        {!notices.length && <p className="archive-empty">No archived notices match these filters.</p>}
        <div className="archive-categories">
          {noticeTypes.map((type) => (
            <NoticeSection key={type} title={sectionTitles[type]} notices={notices.filter((notice) => notice.noticeType === type)} />
          ))}
        </div>
      </details>
    </section>
  )
}

export default ArchivedNotices
