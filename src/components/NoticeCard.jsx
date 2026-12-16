import { isNewNotice } from '../data/noticeDate'

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Karachi',
})

function NoticeCard({ notice }) {
  const published = new Date(`${notice.publicationDate}T${notice.publicationTime || '00:00'}:00+05:00`)
  const [year, month, day] = notice.publicationDate.split('-')
  return (
    <li>
      {isNewNotice(notice) && <span className="badge-new">NEW</span>}
      <a href={notice.officialDocumentUrl} target="_blank" rel="noreferrer">
        {notice.programName}{notice.meritListStage ? ` — ${notice.meritListStage}` : ''}
      </a>
      <time dateTime={notice.publicationTime ? `${notice.publicationDate}T${notice.publicationTime}` : notice.publicationDate}>
        {`${day}-${month}-${year}`}{notice.publicationTime ? ` ${timeFormatter.format(published)}` : ''}
      </time>
      {(notice.reporting || notice.venue || notice.documents) && (
        <details className="notice-logistics w-100">
          <summary>Reporting details</summary>
          <ul className="list-unstyled mb-0">
            {notice.reporting && <li><strong>Time:</strong> {notice.reporting}</li>}
            {notice.venue && <li><strong>Venue:</strong> {notice.venue}</li>}
            {notice.documents && <li><strong>Documents:</strong> {notice.documents}</li>}
          </ul>
        </details>
      )}
    </li>
  )
}

export default NoticeCard
