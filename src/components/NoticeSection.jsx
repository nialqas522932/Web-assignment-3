import NoticeCard from './NoticeCard'

function NoticeSection({ title, notices }) {
  return (
    <section className="notice-subsection">
      <h3 className="section-title">{title}</h3>
      {notices.length ? (
        <ul className="notice-list list-unstyled">
          {notices.map((notice) => <NoticeCard key={notice.id} notice={notice} />)}
        </ul>
      ) : (
        <ul className="notice-list list-unstyled"><li>No notices match the selected filters.</li></ul>
      )}
    </section>
  )
}

export default NoticeSection
