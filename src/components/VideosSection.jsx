import { Icon, VIDEO_ART } from '../art/index.js'
import { SOCIAL } from '../i18n.js'
import './Videos.css'

// Обложки: три разных сюжета художника (в рабочей версии — кадры из роликов клиента).
// Кнопки ▶ нет — плитка ведёт в соцсеть, а не проигрывает видео здесь.
function VideoTile({ video, t }) {
  const social = SOCIAL[video.platform]
  const Art = VIDEO_ART[video.art] || VIDEO_ART.plane
  const label = `${t.videoAria(video.title, t.opensIn[video.platform])} ${t.newWindow}`
  return (
    <li className="vtile">
      <a className="vtile__link" href={social.href} target="_blank" rel="noopener" aria-label={label}>
        <span className="vtile__poster" aria-hidden="true"><Art /></span>
        <span className="vtile__shade" aria-hidden="true" />
        <span className="vtile__caption" aria-hidden="true">
          <span className="vtile__kind">{t.videoWord}</span>
          <span className="vtile__title">{video.title}</span>
          <span className="vtile__platform">
            <Icon name={video.platform} size={16} accent={false} />
            {t.opensIn[video.platform]}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg>
          </span>
        </span>
      </a>
    </li>
  )
}
function SocialButton({ platform, t }) {
  const s = SOCIAL[platform]
  return (
    <a className="social-btn" href={s.href} target="_blank" rel="noopener">
      <span className="social-btn__circle" aria-hidden="true"><Icon name={platform} size={24} className="social-btn__icon" /></span>
      <span className="social-btn__text">
        <span className="social-btn__name">{s.name}</span>
        <span className="social-btn__handle">{s.handle}</span>
      </span>
      <svg className="social-btn__chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5" /></svg>
      <span className="visually-hidden"> {t.newWindow}</span>
    </a>
  )
}

export default function VideosSection({ t }) {
  return (
    <section id="videos" className="section section--stone videos" aria-labelledby="videos-h">
      <div className="container videos__layout">
        <div className="videos__intro">
          <div className="section-head">
            <h2 id="videos-h" tabIndex={-1}>{t.socialTitle}</h2>
            <p>{t.socialText}</p>
          </div>
          <div className="social-list social-list--desk">
            {['tiktok', 'instagram', 'facebook'].map(p => <SocialButton key={p} platform={p} t={t} />)}
          </div>
        </div>
        <ul className="vrow" aria-label={t.videosListLabel}>
          {t.videos.map((v, i) => <VideoTile key={i} video={v} t={t} />)}
        </ul>
        <div className="social-list social-list--mob">
          {['tiktok', 'instagram', 'facebook'].map(p => <SocialButton key={p} platform={p} t={t} />)}
        </div>
      </div>
    </section>
  )
}
