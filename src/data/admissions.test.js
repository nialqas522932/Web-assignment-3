import assert from 'node:assert/strict'
import test from 'node:test'
import { admissionNotices, currentNotices, historicalNotices } from './admissionNotices.js'
import { filterNotices } from './filterNotices.js'
import { isNewNotice } from './noticeDate.js'
import { mainLinks, utilityLinks } from './navigationLinks.js'

test('verified Fall 2026 notices have complete official source metadata', () => {
  assert.equal(admissionNotices.length, 45)
  assert.equal(currentNotices.length, 0)
  assert.equal(historicalNotices.length, 45)
  assert.ok(admissionNotices.every((notice) => (
    notice.id && notice.programName && notice.degreeLevels.length && notice.department
    && notice.admissionSession === 'Fall 2026' && notice.noticeType
    && notice.publicationDate && notice.noticeStatus === 'Archived'
    && notice.officialDocumentUrl.startsWith('https://web.uettaxila.edu.pk/Downloads/PGAdmissions/')
    && notice.sourceUrl === 'https://web.uettaxila.edu.pk/pgadmissions/'
  )))
  assert.equal(admissionNotices.filter((notice) => notice.noticeType === 'Selected Candidates').length, 15)
  assert.equal(admissionNotices.filter((notice) => notice.noticeType === 'Interview Eligible').length, 16)
  assert.equal(admissionNotices.filter((notice) => notice.noticeType === 'Entry Test Eligible').length, 14)
})

test('search, degree, department, session, and year filters combine', () => {
  assert.equal(filterNotices(admissionNotices, { search: 'Data Science' }).length, 3)
  assert.ok(filterNotices(admissionNotices, { degree: 'MS' }).some((notice) => notice.id === 'sel-software-msc'))
  assert.ok(filterNotices(admissionNotices, { degree: 'MSc' }).some((notice) => notice.id === 'sel-software-msc'))
  assert.equal(filterNotices(admissionNotices, { degree: 'PhD', department: 'Civil Engineering' }).length, 2)
  assert.deepEqual(
    filterNotices(admissionNotices, { search: 'interview', degree: 'PhD', department: 'Computer Science' }).map(({ id }) => id),
    ['int-phd-cs'],
  )
  assert.equal(filterNotices(admissionNotices, { session: 'Fall 2026', year: '2026' }).length, 45)
  assert.equal(filterNotices(admissionNotices, { search: 'not a program' }).length, 0)
  assert.equal(filterNotices(admissionNotices, {}).length, 45)
})

test('NEW badge threshold is limited to the last 72 hours and excludes future dates', () => {
  const now = Date.parse('2026-12-16T12:00:00+05:00')
  const atThreshold = { publicationDate: '2026-12-13', publicationTime: '12:00' }
  const tooOld = { publicationDate: '2026-12-13', publicationTime: '11:59' }
  const future = { publicationDate: '2026-12-16', publicationTime: '12:01' }
  assert.equal(isNewNotice(atThreshold, now), true)
  assert.equal(isNewNotice(tooOld, now), false)
  assert.equal(isNewNotice(future, now), false)
  assert.ok(admissionNotices.every((notice) => !isNewNotice(notice, now)))
})

test('navigation has no fake placeholder links and retains disabled unverified headings', () => {
  assert.ok([...utilityLinks, ...mainLinks.flatMap((item) => [item, ...(item.children || [])])]
    .filter((item) => item.href)
    .every((item) => item.href.startsWith('https://') && item.href !== '#'))
  assert.ok(mainLinks.some((item) => item.label === 'Projects' && item.href === null))
  assert.ok(mainLinks.some((item) => item.label === 'Main Sites' && item.href === null && item.children.length > 0))
})
