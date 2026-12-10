import { images } from '../../data/site.js'
import Photo from '../ui/Photo.jsx'

function SignatureIntro() {
  return (
    <section className="bg-cream px-5 pb-24 text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-16">
        <div data-curtain className="overflow-hidden">
          <Photo src={images.signatureLarge} alt="Signature steak" className="aspect-[2/3] size-full" />
        </div>

        <div className="flex flex-col justify-between gap-10">
          <div data-curtain>
            <Photo src={images.signatureSmall} alt="Nusr-Et Special" className="aspect-square w-full" />
          </div>
          <div>
            <h2 data-split className="text-4xl font-semibold text-ember uppercase md:text-5xl">
              Signature Dishes
            </h2>
            <p data-reveal className="mt-5 leading-relaxed text-ink/70">
              Meat turned into culinary art. From beef carpaccio and steak tartare to Tomahawk,
              Toscano and shashlik from the charcoal grill at the heart of the kitchen.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignatureIntro
