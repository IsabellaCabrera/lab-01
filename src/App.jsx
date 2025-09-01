import './App.css'
import { Header, Hero, ProductsCard, UpdatesCard } from './components'
import { productsCards } from './const/productsCard'
import { updatesCards } from './const/updatesCard'

function App() {
//Hola
  return (
    <>
      <Header />
      <Hero />
      <h3 className='section-title'>Latest Updates</h3>
      <section className='last-updates'>
        {
          updatesCards.map(({ id, bgImage, tag, title, desc, big }) => {
            return (
              <UpdatesCard
                key={id}
                bgImg={bgImage}
                tag={tag}
                title={title}
                desc={desc}
                big={big}
              />
            )
          })
        }
      </section>
      <h3 className='section-title'>Our Products</h3>
      <section className='our-products'>
        {
          productsCards.map(({ id, bgImage, avatar, title, desc }) => {
            return (
              <ProductsCard
                key={id}
                bgImg={bgImage}
                avatarImg={avatar}
                title={title}
                desc={desc}
              />
            )
          })
        }
      </section>
    </>
  )
}

export default App
