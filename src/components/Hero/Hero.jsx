import { Button } from '../Button/Button'
import './hero.css'
export const Hero = () => {
    return (
        <div className='hero'>
            <div className='hero-content'>
                <img
                    className='avatar-img'
                    src="https://fastcdn.hoyoverse.com/content-v2/plat/113653/1ebc11aa9d90c9d9aa35a3f26e7547f1_4906443086798170783.png"
                    alt="avatar-img" />
                <h3 className='hero-subtitle'>
                    Honkai: Star Rail
                </h3>
                <h1 className='hero-title'>
                    Honkai: Star Rail V3.4 "For the Sun is Set to Die" Is Now Online!
                </h1>
                <Button label='More' variant={'secondary'} />
            </div>
        </div>
    )
}