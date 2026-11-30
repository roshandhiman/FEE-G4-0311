import { useState } from 'react'

const storageKey = 'okokokokok-students'
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

function loadStudents() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function StudentDirectory({ username }) {
  const [students, setStudents] = useState(loadStudents)
  const [query, setQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('recent')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const searchTerms = query.trim().toLowerCase().split(/\s+/)
  const visibleStudents = students.filter(({ name, id, course }) =>
    searchTerms.every(term => [name, id, course].some(value => value.toLowerCase().includes(term)))
  )

  if (sortOrder !== 'recent') {
    const [field, direction] = sortOrder.split('-')
    const multiplier = direction === 'asc' ? 1 : -1
    visibleStudents.sort((a, b) => multiplier * collator.compare(a[field], b[field]))
  }

  function addStudent(event) {
    event.preventDefault()
    const studentForm = event.currentTarget
    const form = new FormData(studentForm)
    const student = {
      name: form.get('name').trim(),
      id: form.get('id').trim(),
      course: form.get('course').trim(),
    }

    if (!student.name || !student.id || !student.course) {
      setError('Enter a name, student ID, and course.')
      return
    }

    if (students.some(({ id }) => id.toLowerCase() === student.id.toLowerCase())) {
      setError('That student ID already exists.')
      return
    }

    const updatedStudents = [student, ...students]
    try {
      localStorage.setItem(storageKey, JSON.stringify(updatedStudents))
    } catch {
      setError('Could not save the student in this browser.')
      return
    }

    setStudents(updatedStudents)
    setQuery('')
    setError('')
    setSaved(true)
    studentForm.reset()
  }

  return (
    <div className="student-dashboard">
      <section className="student-entry" aria-labelledby="student-entry-heading">
        <h2 className="card-title" id="student-entry-heading">■ Add student</h2>
        <p className="student-welcome">Welcome, {username}!</p>
        <form aria-labelledby="student-entry-heading" onSubmit={addStudent} onChange={() => {
          setError('')
          setSaved(false)
        }}>
          <label htmlFor="student-name">Name</label>
          <input id="student-name" name="name" required />

          <label htmlFor="student-id">Student ID</label>
          <input id="student-id" name="id" required />

          <label htmlFor="student-course">Course</label>
          <input id="student-course" name="course" required />

          {error && <p role="alert">{error}</p>}
          <button type="submit">Save student</button>
          {saved && <p role="status">Student added.</p>}
        </form>
      </section>

      <section className="student-directory" aria-labelledby="students-heading">
        <h2 className="card-title" id="students-heading">■ Students</h2>
        <div className="student-controls">
          <div>
            <label htmlFor="student-search">Search students</label>
            <input id="student-search" type="search" placeholder="Name, ID, or course"
              value={query} onChange={event => setQuery(event.target.value)} />
          </div>
          <div>
            <label htmlFor="student-sort">Sort by</label>
            <select id="student-sort" value={sortOrder} onChange={event => setSortOrder(event.target.value)}>
              <option value="recent">Recently added</option>
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
              <option value="id-asc">ID (ascending)</option>
              <option value="id-desc">ID (descending)</option>
              <option value="course-asc">Course (A–Z)</option>
              <option value="course-desc">Course (Z–A)</option>
            </select>
          </div>
        </div>

        {visibleStudents.length > 0 ? (
          <ul className="student-list" aria-labelledby="students-heading">
            {visibleStudents.map(({ name, id, course }) => (
              <li className="student-card" key={id}>
                <h3>{name}</h3>
                <dl>
                  <dt>ID</dt>
                  <dd>{id}</dd>
                  <dt>Course</dt>
                  <dd>{course}</dd>
                </dl>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">{query.trim() ? 'No students match your search.' : 'No students added yet.'}</p>
        )}
      </section>
    </div>
  )
}
