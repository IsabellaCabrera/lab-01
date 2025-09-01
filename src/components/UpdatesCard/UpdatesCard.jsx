import './updatesCard.css'

export const UpdatesCard = ({ bgImg, tag, title, desc, big }) => {
    return (
        <article
            className={`updates-card ${big ? 'big' : null}`}
            style={{
                backgroundImage: `url(${bgImg})`
                // Back ticks porque es una variable en una string
            }}
        >
            <span className='tag'>
                <p>{tag}</p>
            </span>
            <div className='updates-card-info'>
                <p>{title}</p>
                <p>{desc}</p>
            </div>
        </article>
    )
}
