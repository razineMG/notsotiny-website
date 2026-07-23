import { NEWS } from '../constants.js';

export default function News() {
  return (
    <div className="news-list">
      {NEWS.map((item, idx) => (
        <div className="news-item" key={idx}>
          <div className="news-date">{item.date}</div>
          <div className="news-body">
            <h4>{item.title}</h4>
            <p>{item.body}</p>
            {item.href && (
              <p>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.linkLabel || 'Learn more'}
                </a>
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
