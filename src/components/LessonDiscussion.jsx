export default function LessonDiscussion({lesson, code}) {
  return (
    <section className="lesson-discussion" aria-labelledby={`lesson-title-${code}`}>
      <h4 id={`lesson-title-${code}`}>{lesson.title}</h4>
      <p>{lesson.intro}</p>
      <h5>Yang perlu dipahami</h5>
      <ul>{lesson.points.map(point => <li key={point}>{point}</li>)}</ul>
      <h5>Kosakata penting</h5>
      <dl className="lesson-vocabulary">
        {lesson.vocabulary.map(([word, meaning]) => (
          <div key={word}><dt lang="en">{word}</dt><dd>{meaning}</dd></div>
        ))}
      </dl>
      <h5>{lesson.exampleTitle}</h5>
      <blockquote lang="en" className="lesson-example">{lesson.example}</blockquote>
      <p className="lesson-translation"><strong>Artinya:</strong> {lesson.translation}</p>
      <div className="lesson-takeaway"><strong>Ingat kembali</strong><p>{lesson.takeaway}</p></div>
      {lesson.sources?.length > 0 && (
        <div className="lesson-sources"><h5>Referensi materi</h5>{lesson.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<span className="sr-only"> (terbuka di tab baru)</span></a>)}</div>
      )}
    </section>
  );
}
