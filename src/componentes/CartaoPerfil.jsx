
import { useState } from 'react';
import DetalhesDestino from './DetalhesDestino';

const imagens = {
  viana: 'https://www.pi.gov.br/wp-content/uploads/2025/10/13749a43-46f3-4e1d-a2df-d41c1cdbeeb6.jpeg',
  capivara: 'https://www.pi.gov.br/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-27-at-10.17.43-2-scaled.jpeg',
  seteCidades: 'https://www.pi.gov.br/wp-content/uploads/2025/07/89965165-bbb6-48f8-858e-130118c45f6b-scaled.jpeg',
  pedroII: 'https://www.pi.gov.br/wp-content/uploads/2025/10/843f7ceb-9b6d-4f5d-894b-2718872e0d7d-scaled.jpeg',
  rioPoti: 'https://www.pi.gov.br/wp-content/uploads/2025/12/Canion-do-Rio-Poti-Foto-Thiago-Amaral.jpeg',
  delta: 'https://www.pi.gov.br/wp-content/uploads/2025/10/c77eab25-181a-4ef7-9e69-c90527814b6c-scaled.jpeg',
  oeiras: 'https://www.pi.gov.br/wp-content/uploads/2025/10/6490f1c3-ec7d-4fe6-a00d-d780900bae43-scaled.jpeg',
  amarante: 'https://www.pi.gov.br/wp-content/uploads/2025/10/8d97f47e-95ed-4fa5-8d17-a00e5b38966e-scaled.jpeg',
  pedraDoSal: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Praia_da_Pedra_do_Sal_Parna%C3%ADba.JPG',
  atalaia: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Praia_de_Atalaia_%2821397003943%29.jpg',
  barraGrande: 'https://www.pi.gov.br/wp-content/uploads/2025/05/IMG_4249.jpeg',
  praiasPiaui: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Praia_do_Coqueiro_-_Luis_Correia%2C_Piau%C3%AD%2C_Brasil_-_praias.jpg',
  teresina: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Ponte_Estaiada_de_Teresina.JPG',
  cajuina: 'https://bcr.iphan.gov.br/wp-content/uploads/tainacan-items/65998/70099/Imagem-107-Foto-Marcio-Vasconcelos--scaled.jpg'
};

const destinos = [
  {
    nome: 'Cânions do Viana',
    local: 'Bom Jesus - PI',
    categoria: 'Sul do Piauí',
    descricao: 'Paisagens naturais e grandes paredões rochosos no sul do estado.',
    historia: 'Os Cânions do Viana são um atrativo natural localizado em Bom Jesus. Suas formações rochosas e seus vales compõem uma paisagem marcante do sul piauiense.',
    horario: 'Consultar responsáveis locais antes da visita.',
    imagem: imagens.viana,
    galeria: [imagens.viana]
  },
  {
    nome: 'Serra da Capivara',
    local: 'São Raimundo Nonato - PI',
    categoria: 'Sul do Piauí',
    descricao: 'Patrimônio arqueológico com pinturas rupestres e paisagens da Caatinga.',
    historia: 'O Parque Nacional da Serra da Capivara reúne milhares de sítios arqueológicos e pinturas rupestres. É reconhecido como Patrimônio Mundial pela UNESCO.',
    horario: 'Consultar o parque e os condutores credenciados antes da visita.',
    imagem: imagens.capivara,
    galeria: [imagens.capivara]
  },
  {
    nome: 'Serra das Confusões',
    local: 'Caracol e região - PI',
    categoria: 'Sul do Piauí',
    descricao: 'Parque nacional com formações rochosas e vegetação característica.',
    historia: 'O Parque Nacional da Serra das Confusões protege uma extensa área de paisagens naturais e biodiversidade do sul piauiense.',
    horario: 'Consultar o ICMBio antes de planejar a visita.',
    imagem: 'https://turismo.pi.gov.br/wp-content/uploads/2025/12/IMG_8965.jpeg',
    galeria: ['https://turismo.pi.gov.br/wp-content/uploads/2025/12/IMG_8965.jpeg']
  },
  {
    nome: 'Parque Nacional de Sete Cidades',
    local: 'Piracuruca e Brasileira - PI',
    categoria: 'Norte e Centro',
    descricao: 'Formações rochosas curiosas, pinturas rupestres e trilhas naturais.',
    historia: 'O parque é conhecido por suas formações rochosas que lembram figuras e construções. Também abriga pinturas rupestres e paisagens naturais.',
    horario: 'Consultar a administração do parque antes da visita.',
    imagem: imagens.seteCidades,
    galeria: [imagens.seteCidades]
  },
  {
    nome: 'Pedro II',
    local: 'Pedro II - PI',
    categoria: 'Norte e Centro',
    descricao: 'Cidade conhecida pelas opalas, pelo artesanato e pelo clima agradável.',
    historia: 'Pedro II construiu sua identidade cultural em torno do artesanato, da produção de opalas e de suas tradições. O Morro do Gritador é um de seus atrativos naturais.',
    horario: 'Cidade aberta à visitação. Horários de atrações e lojas variam.',
    imagem: imagens.pedroII,
    galeria: [imagens.pedroII]
  },
  {
    nome: 'Cânion do Rio Poti',
    local: 'Buriti dos Montes - PI',
    categoria: 'Norte e Centro',
    descricao: 'Paredões rochosos e águas que formam uma paisagem impressionante.',
    historia: 'O Cânion do Rio Poti é um atrativo natural marcado por paredões de rocha e pelo curso do rio, no norte do Piauí.',
    horario: 'Consultar guias e operadores locais antes da visita.',
    imagem: imagens.rioPoti,
    galeria: [imagens.rioPoti]
  },
  {
    nome: 'Praia da Pedra do Sal',
    local: 'Parnaíba - PI',
    categoria: 'Litoral',
    descricao: 'Praia conhecida por seus rochedos graníticos e pelo encontro com o mar.',
    historia: 'A Pedra do Sal é uma das praias de Parnaíba. Seus rochedos avançam pelo oceano e dividem a praia em trechos de mar bravo e mar mais tranquilo.',
    horario: 'Acesso à praia durante o dia. Consulte as condições do mar.',
    imagem: imagens.pedraDoSal,
    galeria: [imagens.pedraDoSal]
  },
  {
    nome: 'Praia de Atalaia',
    local: 'Luís Correia - PI',
    categoria: 'Litoral',
    descricao: 'Praia com extensa faixa de areia e estrutura de quiosques.',
    historia: 'A Praia de Atalaia é um dos principais pontos de encontro de moradores e turistas em Luís Correia.',
    horario: 'Acesso à praia durante o dia. Consulte os horários dos estabelecimentos.',
    imagem: imagens.atalaia,
    galeria: [imagens.atalaia]
  },
  {
    nome: 'Barra Grande',
    local: 'Cajueiro da Praia - PI',
    categoria: 'Litoral',
    descricao: 'Destino conhecido pelas paisagens litorâneas e pela prática de kitesurf.',
    historia: 'Barra Grande ganhou destaque no turismo piauiense por suas praias, hospedagens e atividades ligadas ao mar e ao vento.',
    horario: 'Praia com acesso público. Horários de passeios e serviços variam.',
    imagem: imagens.barraGrande,
    galeria: [imagens.barraGrande]
  },
  {
    nome: 'Delta do Parnaíba',
    local: 'Ilha Grande - PI',
    categoria: 'Litoral',
    descricao: 'Ilhas, canais, manguezais e passeios de barco em uma paisagem natural especial.',
    historia: 'O Delta do Parnaíba é formado pela divisão do rio em diversos braços que alcançam o oceano, criando ilhas, canais e manguezais.',
    horario: 'Passeios turísticos dependem das agências e das condições de maré.',
    imagem: imagens.delta,
    galeria: [imagens.delta]
  }
];

const comidas = [
  {
    nome: 'Maria Isabel',
    descricao: 'Arroz preparado com carne de sol e temperos regionais.',
    imagem: 'https://piauihoje.com/migration/public_html/media/image_bank/2018/9/maria-isabel.jpg'
  },
  {
    nome: 'Paçoca de carne de sol',
    descricao: 'Preparação tradicional com carne de sol e farinha de mandioca.',
    imagem: 'https://s2-receitas.glbimg.com/_su8hGs_hZneXO_LyECvBnB_8yo=/0x145%3A960x1130/924x0/smart/filters:strip_icc%28%29/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6d/internal_photos/bs/2020/C/i/W59w8LTr2ycHkRULQTGA/whatsapp-image-2020-07-02-at-15.57.31.jpeg'
  },
  {
    nome: 'Baião de dois',
    descricao: 'Combinação de arroz, feijão e ingredientes regionais.',
    imagem: 'https://www.cleobemalimentos.com.br/wp-content/uploads/2025/08/Baiao-de-dois.webp'
  },
  {
    nome: 'Cajuína',
    descricao: 'Bebida tradicional feita a partir do suco do caju.',
    imagem: imagens.cajuina
  }
];

const cultura = [
  {
    nome: 'Oeiras',
    descricao: 'Primeira capital do Piauí, preserva igrejas, construções históricas e tradições religiosas.',
    imagem: imagens.oeiras
  },
  {
    nome: 'Teresina',
    descricao: 'A capital reúne museus, centros culturais, artesanato e manifestações populares.',
    imagem: imagens.teresina
  },
  {
    nome: 'Amarante',
    descricao: 'Cidade marcada pelo patrimônio arquitetônico, pela literatura e por tradições culturais.',
    imagem: imagens.amarante
  }
];

const litoral = [
  {
    nome: 'Praias do Piauí',
    descricao: 'O litoral piauiense reúne praias, vilas e paisagens que convidam ao descanso.',
    imagem: imagens.praiasPiaui
  },
  {
    nome: 'Delta do Parnaíba',
    descricao: 'Conheça os passeios de barco entre ilhas, canais e manguezais.',
    imagem: imagens.delta
  },
  {
    nome: 'Barra Grande',
    descricao: 'Um destino conhecido por suas paisagens e atividades ligadas ao mar.',
    imagem: imagens.barraGrande
  }
];

function CartaoPerfil() {
  const [filtro, setFiltro] = useState('Todos');
  const [destinoSelecionado, setDestinoSelecionado] = useState(null);

  const filtros = [
    'Todos',
    'Sul do Piauí',
    'Norte e Centro',
    'Litoral'
  ];

  const destinosFiltrados = filtro === 'Todos'
    ? destinos
    : destinos.filter(destino => destino.categoria === filtro);

  if (destinoSelecionado) {
    return (
      <DetalhesDestino
        destino={destinoSelecionado}
        onVoltar={() => setDestinoSelecionado(null)}
      />
    );
  }

  const renderizarCartoes = (lista) => (
    <div className="grade-destinos">
      {lista.map((item, index) => (
        <article className="cartao-destino" key={`${item.nome}-${index}`}>
          <div className="imagem-cartao">
            {item.imagem ? (
              <img
                src={item.imagem}
                alt={item.nome}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <div className="imagem-indisponivel">
                Fotografia do local em atualização
              </div>
            )}
          </div>
          <div className="conteudo-cartao">
            {item.categoria && <small>{item.categoria}</small>}
            <h3>{item.nome}</h3>
            {item.local && <p className="local-destino">{item.local}</p>}
            <p>{item.descricao}</p>
            {item.historia && (
              <button
                className="btn-conhecer"
                onClick={() => setDestinoSelecionado(item)}
              >
                Conheça mais
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <main>
      <section className="capa" id="inicio">
        <div className="capa-conteudo">
          <span>EXPLORE PIAUÍ</span>
          <h1>Descubra um Piauí que encanta.</h1>
          <p>
            Natureza, história, cultura e sabores.
            Explore os destinos que fazem do Piauí um lugar especial.
          </p>
          <a href="#destinos" className="btn-explorar">
            Conhecer destinos
          </a>
        </div>
      </section>

      <section className="secao-destinos" id="destinos">
        <div className="titulo-secao">
          <span>DESTINOS TURÍSTICOS</span>
          <h2>Conheça o Piauí</h2>
          <p>Escolha uma região e descubra novos lugares.</p>
        </div>

        <div className="filtros-destinos">
          {filtros.map(item => (
            <button
              key={item}
              className={filtro === item ? 'filtro ativo' : 'filtro'}
              onClick={() => setFiltro(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {renderizarCartoes(destinosFiltrados)}
      </section>

      <section className="secao-litoral" id="litoral">
        <div className="titulo-secao">
          <span>BELEZAS DO NORDESTE</span>
          <h2>O litoral piauiense</h2>
          <p>Praias, paisagens naturais e experiências à beira-mar.</p>
        </div>
        {renderizarCartoes(litoral)}
      </section>

      <section className="secao-cultura" id="cultura">
        <div className="titulo-secao">
          <span>HISTÓRIA E IDENTIDADE</span>
          <h2>Cultura piauiense</h2>
          <p>
            Conheça as cidades, tradições, manifestações culturais
            e histórias que formam a identidade do Piauí.
          </p>
        </div>
        {renderizarCartoes(cultura)}
      </section>

      <section className="secao-gastronomia" id="gastronomia">
        <div className="titulo-secao">
          <span>TRADIÇÃO E SABOR</span>
          <h2>Gastronomia do Piauí</h2>
          <p>Descubra alguns sabores tradicionais da culinária piauiense.</p>
        </div>
        {renderizarCartoes(comidas)}
      </section>
    </main>
  );
}

export default CartaoPerfil;
