import { zamanFormati } from './api'

export function HaberKarti({ makale }) {
    const { source, author, title, description, url, urlToImage, publishedAt } = makale

    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="haber-karti">
            <div className="haber-resim">
                {urlToImage ? (
                    <img src={urlToImage} alt={title} loading="lazy" />
                ) : (
                    <div className="resim-yok">📰</div>
                )}
                <span className="kaynak">{source?.name}</span>
            </div>
            <div className="haber-icerik">
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="meta">
                    <span>{author || 'Bilinmiyor'}</span>
                    <span>{zamanFormati(publishedAt)}</span>
                </div>
            </div>
        </a>
    )
}
