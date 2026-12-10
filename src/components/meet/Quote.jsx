const mark = 'font-display pointer-events-none absolute text-[12rem] leading-none text-cream/10 select-none md:text-[18rem]'

function Quote() {
  return (
    <section className="relative mx-auto max-w-5xl px-5 py-28 text-center">
      <span aria-hidden="true" className={`${mark} top-8 left-2`}>
        &ldquo;
      </span>
      <span aria-hidden="true" className={`${mark} right-2 -bottom-16`}>
        &rdquo;
      </span>

      <figure className="relative">
        <blockquote>
          <p data-split className="text-2xl font-semibold uppercase md:text-4xl md:leading-snug">
            There is no coincidence.
            <br />
            Focus, patience, hard work and a true heart.
          </p>
        </blockquote>
        <figcaption data-reveal className="font-display mt-8 text-gold italic">
          <span className="block text-2xl">Nusret Gökçe</span>
          <span className="text-sm">&ldquo;Saltbae&rdquo;</span>
        </figcaption>
      </figure>
    </section>
  )
}

export default Quote
