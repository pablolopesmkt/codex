const App = () => {
  return (
    <main className="page">
      <section className="hero" id="topo">
        <p className="kicker">Crescimento em rede com estratégia, não promessa.</p>
        <h1 className="headline">
          O novo crescimento em rede começa antes do convite. Começa pela confiança.
        </h1>
        <p className="subheadline">
          Uma visão mais madura, estratégica e sustentável para quem quer crescer em rede sem depender de promessas, pressão ou comunicação genérica.
        </p>
        <div className="cta-group">
          <a className="btn btn-primary" href="#contato">
            Agendar conversa estratégica
          </a>
          <a className="btn btn-secondary" href="#visao">
            Conhecer a visão
          </a>
        </div>
        <p className="microcopy">
          Para profissionais que querem crescer com posicionamento, reputação e consistência.
        </p>
        <p className="signals">Estratégia · Conexão · Reputação</p>
      </section>

      <section className="visao" id="visao">
        <h2>Visão</h2>
        <p>
          Crescimento em rede com base em direção estratégica, construção de reputação e conexão humana consistente.
        </p>
      </section>

      <section className="contato" id="contato" aria-label="Contato">
        <h2>Contato</h2>
        <p>Âncora temporária para validação do CTA principal.</p>
      </section>
    </main>
  )
}

export default App
