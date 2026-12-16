function AdmissionFilters({ search, setSearch, degree, setDegree, department, setDepartment, departments, onReset }) {
  return (
    <section className="filter-bar d-flex flex-wrap" aria-label="Search and filter admission notices">
      <label className="visually-hidden" htmlFor="searchInput">Search programs</label>
      <input
        className="form-control"
        type="search"
        id="searchInput"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search program (e.g., PhD Software Engineering)…"
        aria-label="Search programs"
      />
      <label className="visually-hidden" htmlFor="levelFilter">Filter by degree level</label>
      <select className="form-control" id="levelFilter" value={degree} onChange={(event) => setDegree(event.target.value)} aria-label="Filter by degree level">
        <option value="all">All Levels</option>
        <option value="MSc">MSc</option>
        <option value="MS">MS</option>
        <option value="PhD">PhD</option>
      </select>
      <label className="visually-hidden" htmlFor="departmentFilter">Filter by department</label>
      <select className="form-control" id="departmentFilter" value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Filter by department">
        <option value="all">All Departments</option>
        {departments.map((name) => <option key={name} value={name}>{name}</option>)}
      </select>
      <button type="button" className="filter-reset btn btn-link p-0" onClick={onReset} disabled={!search && degree === 'all' && department === 'all'}>
        Clear filters
      </button>
    </section>
  )
}

export default AdmissionFilters
