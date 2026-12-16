import { useMemo, useState } from 'react'
import Header from '../components/Header'
import Breadcrumbs from '../components/Breadcrumbs'
import AdmissionFilters from '../components/AdmissionFilters'
import ArchivedNotices from '../components/ArchivedNotices'
import NoticeSection from '../components/NoticeSection'
import ApplicationForms from '../components/ApplicationForms'
import Footer from '../components/Footer'
import { admissionNotices } from '../data/admissionNotices'
import { filterNotices } from '../data/filterNotices'

function AdmissionsPage() {
  const [search, setSearch] = useState('')
  const [degree, setDegree] = useState('all')
  const [department, setDepartment] = useState('all')
  const [session, setSession] = useState('all')
  const [year, setYear] = useState('all')

  const departments = useMemo(() => [...new Set(admissionNotices.map((notice) => notice.department))].sort(), [])
  const availableSessions = useMemo(() => [...new Set(admissionNotices.map((notice) => notice.admissionSession))].sort(), [])
  const availableYears = useMemo(() => [...new Set(admissionNotices.map((notice) => notice.publicationDate.slice(0, 4)))].sort().reverse(), [])
  const filteredNotices = useMemo(
    () => filterNotices(admissionNotices, { search, degree, department, session, year }),
    [search, degree, department, session, year],
  )
  const hasActiveFilters = Boolean(search || degree !== 'all' || department !== 'all' || session !== 'all' || year !== 'all')

  function resetFilters() {
    setSearch('')
    setDegree('all')
    setDepartment('all')
    setSession('all')
    setYear('all')
  }

  return (
    <>
      <Header />
      <Breadcrumbs />
      <main className="container">
        <h1>MSc/MS/PhD Degree Programs Admission Fall-2026</h1>
        <AdmissionFilters
          search={search}
          setSearch={setSearch}
          degree={degree}
          setDegree={setDegree}
          department={department}
          setDepartment={setDepartment}
          departments={departments}
          onReset={resetFilters}
        />
        <section className="notices active">
          <NoticeSection
            title="List of Selected Candidates for Admission"
            notices={filteredNotices.filter((notice) => notice.noticeType === 'Selected Candidates')}
          />
        </section>
        <ArchivedNotices
          notices={filteredNotices.filter((notice) => notice.noticeType !== 'Selected Candidates')}
          year={year}
          setYear={setYear}
          session={session}
          setSession={setSession}
          availableYears={availableYears}
          availableSessions={availableSessions}
          hasActiveFilters={hasActiveFilters}
        />
        <ApplicationForms />
      </main>
      <Footer />
    </>
  )
}

export default AdmissionsPage
