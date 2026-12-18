export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Corte e Estilo Barbershop
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Transformamos seu visual com corte preciso e barba perfeita. Agende agora.
        </p>
      </section>

      <section className="py-16 grid max-w-3xl mx-auto gap-6 px-4">
        <article className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Cortes Masculinos</h3>
          <p className="text-gray-600">
            Cortes modernos e clássicos,feitos com tesoura e máquina.
          </p>
        </article>

        <article className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Barba</h3>
          <p className="text-gray-600">
            Barba feita à navalha com acabamento impecável.
          </p>
        </article>

        <article className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Horário Flexível</h3>
          <p className="text-gray-600">
            Agende quando quiser, temos horários matinais e noturnos.
          </p>
        </article>
      </section>

      <section className="py-16 bg-primary text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Agende seu corte</h2>
        <p className="text-white/80 mb-8">Escolha o melhor horário e venha nos visitar.</p>
        <a
          href="/contact"
          className="inline-block bg-white text-primary px-6 py-2 rounded hover:bg-gray-100 transition">
          Contato
        </a>
      </section>
    </main>
  )
}