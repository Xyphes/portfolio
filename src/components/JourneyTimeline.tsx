import { journey } from '../data/portfolio'
import { Reveal } from './Reveal'

export const JourneyTimeline = () => (
    <section id="parcours" className="section section-journey" aria-labelledby="journey-title">
        <div className="section-heading journey-heading">
            <div>
                <span className="section-index">02 / PARCOURS</span>
                <h2 id="journey-title" tabIndex={-1}>Une trajectoire construite sur le terrain.</h2>
            </div>
            <p>
                Cinq expériences de 2021 à aujourd’hui : maintenance web, pilotage produit,
                développement full-stack, mobile puis ingénierie cartographique.
            </p>
        </div>

        <div className="journey-layout">
            <div className="journey-route" aria-hidden="true">
                <span className="journey-route-line" />
                <span className="journey-route-progress" />
                <div className="journey-route-label">
                    <span>START</span>
                    <span>NOW</span>
                </div>
            </div>

            <ol className="journey-list">
                {journey.map((item, index) => (
                    <li key={`${item.company}-${item.period}`}>
                        <Reveal delay={index * 70}>
                            <article className="journey-card">
                                <span className="journey-point" aria-hidden="true"><i /></span>
                                <div className="journey-date">{item.period}</div>
                                <div className="journey-main">
                                    <div className="journey-company">
                                        <img src={item.logo} alt="" />
                                        <div>
                                            <h3>{item.company}</h3>
                                            <p>{item.role}</p>
                                        </div>
                                    </div>
                                    <p className="journey-description">{item.description}</p>
                                    <ul className="journey-tags" aria-label="Domaines associés">
                                        {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                                    </ul>
                                </div>
                            </article>
                        </Reveal>
                    </li>
                ))}
            </ol>
        </div>

        <div className="education-strip" aria-label="Formation">
            <div className="education-intro">
                <span>FORMATION</span>
                <strong>Une base d’ingénieur, ouverte sur l’international.</strong>
            </div>
            <article>
                <img src="/images/schools/epita.png" alt="" />
                <div><strong>EPITA</strong><span>Ingénierie informatique</span></div>
            </article>
            <article>
                <img src="/images/schools/heriotwatt.png" alt="" />
                <div><strong>Heriot-Watt</strong><span>Semestre international · Écosse</span></div>
            </article>
        </div>
    </section>
)
