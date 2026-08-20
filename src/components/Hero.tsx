'use client';

export default function Hero({ questionCount, answerCount }: { questionCount: number; answerCount: number }) {
  return (
    <div className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-badge">🎓 Knowledge Repository</div>
        <h1 className="hero-title">
          Where Curiosity
          <br />
          <em>Finds Answers</em>
        </h1>
        <p className="hero-sub">
          Post doubts, tag subjects, upvote answers and build your reputation in a thriving academic community.
        </p>
        <div className="hero-stats">
          <div className="hstat">
            <span className="hstat-num">{questionCount}</span>
            <span className="hstat-lbl">Questions</span>
          </div>
          <div className="hstat-sep" />
          <div className="hstat">
            <span className="hstat-num">148</span>
            <span className="hstat-lbl">Students</span>
          </div>
          <div className="hstat-sep" />
          <div className="hstat">
            <span className="hstat-num">{answerCount}</span>
            <span className="hstat-lbl">Answers</span>
          </div>
        </div>
      </div>
      <div className="hero-orb orb1" />
      <div className="hero-orb orb2" />
      <div className="hero-orb orb3" />
    </div>
  );
}
