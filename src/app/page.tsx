import Cursor        from '@/components/layout/Cursor'
import Navbar        from '@/components/layout/Navbar'
import Footer        from '@/components/layout/Footer'
import Hero          from '@/sections/medicina/Hero'
import Sobre         from '@/sections/medicina/Sobre'
import Especialidades from '@/sections/medicina/Especialidades'
import Metodo        from '@/sections/medicina/Metodo'
import Carrossel     from '@/sections/medicina/Carrossel'
import Pacientes     from '@/sections/medicina/Pacientes'
import Consulta      from '@/sections/medicina/Consulta'

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Especialidades />
        <Metodo />
        <Carrossel />
        <Pacientes />
        <Consulta />
      </main>
      <Footer />
    </>
  )
}
