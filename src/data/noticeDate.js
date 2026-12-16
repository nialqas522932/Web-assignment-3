export function isNewNotice(notice, now = Date.now()) {
  const publicationDate = new Date(`${notice.publicationDate}T${notice.publicationTime || '00:00'}:00+05:00`).getTime()
  const age = now - publicationDate
  return age >= 0 && age <= 72 * 60 * 60 * 1000
}
