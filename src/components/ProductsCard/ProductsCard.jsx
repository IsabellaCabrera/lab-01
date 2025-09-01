import { Button } from '../Button/Button'
import './productsCard.css'

export const ProductsCard = ({ bgImg, avatarImg, title, desc }) => {
    return (
        <article
            className='products-card'
            style={{
                backgroundImage: `url(${bgImg})`
            }}
        >

            <div className='products-card-footer'>
                <div className='products-card-info'>
                    <img src={avatarImg} alt="avatar" />
                    <div>
                    <p>{title}</p>
                    <p>{desc}</p>
                    </div>
                </div>
                <Button label='More' variant='primary' />
            </div>
        </article>
    )
}