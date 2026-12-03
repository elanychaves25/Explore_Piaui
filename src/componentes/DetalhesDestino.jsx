
function DetalhesDestino({ destino, onVoltar }) {
  if (!destino) return null;

  const endereco = `${destino.nome}, ${destino.local}, Piauí, Brasil`;

  return (
    <main className="detalhes-destino">

      <button className="btn-voltar" onClick={onVoltar}>
        ← Voltar aos destinos
      </button>

      <header className="detalhes-capa">
        <img src={destino.imagem} alt={destino.nome} />

        <div className="detalhes-capa-texto">
          <span>{destino.categoria}</span>
          <h1>{destino.nome}</h1>
          <p>{destino.local}</p>
        </div>
      </header>

      <div className="detalhes-layout">

        <div className="detalhes-principal">

          <section className="bloco-detalhes">
            <span className="subtitulo-detalhes">CONHEÇA O DESTINO</span>
            <h2>História e características</h2>
            <p>{destino.historia || destino.descricao}</p>
          </section>

          <section className="bloco-detalhes">
            <span className="subtitulo-detalhes">REGISTROS DO LUGAR</span>
            <h2>Galeria de fotografias</h2>

            <div className="galeria-destino">
              {(destino.galeria || [destino.imagem]).map((foto, index) => (
                <img
                  key={index}
                  src={foto}
                  alt={`${destino.nome} - fotografia ${index + 1}`}
                />
              ))}
            </div>
          </section>

        </div>

        <aside className="painel-informacoes">

          <div className="informacao-item">
            <span>LOCALIZAÇÃO</span>
            <h3>{destino.local}</h3>
          </div>

          <div className="informacao-item">
            <span>HORÁRIO DE VISITAÇÃO</span>
            <p>{destino.horario || 'Consulte os responsáveis locais.'}</p>
          </div>

          <div className="informacao-item">
            <span>REGIÃO</span>
            <p>{destino.categoria}</p>
          </div>

          <a
            className="btn-mapa"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`}
            target="_blank"
            rel="noreferrer"
          >
            Ver localização no mapa
          </a>

        </aside>

      </div>
    </main>
  );
}

export default DetalhesDestino;
