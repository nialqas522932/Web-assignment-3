export function filterNotices(notices, filters = {}) {
  const { search = '', degree = 'all', department = 'all', session = 'all', year = 'all' } = filters
  const query = search.trim().toLocaleLowerCase()

  return notices.filter((notice) => {
    const matchesSearch = !query || [notice.programName, notice.department, notice.noticeType, notice.admissionSession]
      .some((value) => value.toLocaleLowerCase().includes(query))
    const matchesDegree = degree === 'all' || notice.degreeLevels.includes(degree)
    const matchesDepartment = department === 'all' || notice.department === department
    const matchesSession = session === 'all' || notice.admissionSession === session
    const matchesYear = year === 'all' || notice.publicationDate.startsWith(year)
    return matchesSearch && matchesDegree && matchesDepartment && matchesSession && matchesYear
  })
}
