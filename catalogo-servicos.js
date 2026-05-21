/*
BANCO DE DADOS DOS SERVIÇOS DIGITAIS EM JAVASCRIPT

    1. Dados Aparentes (visíveis ao usuário):
    
        Imagem → Icone do Serviço
        Nome do Serviço → Inserção Manual
        Preço Atual → Inserção Manual
        Preço Decimal → Inserção Manual
        Preço Antigo → Inserção Manual
        Benefícios → Inserção Manual
        Preço com Desconto (OFF) → Inserção Manual

    2. Dados Ocultos (uso interno): Estrutura para facilitar os filtros de busca

        Categoria → Inserção Manual - Lista
        Palavras-Chave → Inserção Manual - Lista

*/

const todosServicosDigitais = [
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },
    {
        id: 1,
        imagem: 'https://digitalltech-solutions.github.io/infoprodutos-imagens/capas-videos/pack-de-videos-informatica/mockup-infoproduto-um.png',
        nome: 'Edição de Vídeo Profissional',
        preco_atual: '149',
        preco_atual_decimal: ',90',
        preco_antigo: 199.90,
        desconto_off: '25% OFF',
        parcelamento: '3x de R$ 49,97 sem juros',
        beneficios: 'Corte e montagem, Trilha sonora, Legendas, Correção de cor, Entrega em até 5 dias',
        categoria: 'tudo, todos os serviços, edição, vídeo, produção audiovisual, criação de conteúdo, social media, youtube, reels, tiktok',
        palavras_chave: 'edição de vídeo, corte, montagem, motion, legenda, trilha, color grading, audiovisual, conteúdo digital',
        pagina_vendas: 'https://exemplo.com/servico-edicao-video',
        secao_comentario: 'https://exemplo.com/servico-edicao-video#comentarios',
        outros: ''
    },

];
const containerPai = document.getElementById('secao-cards-serviços');
const CARDS_INICIAIS = 7;
const CARDS_POR_PASSO = 7;
let totalVisiveis = CARDS_INICIAIS;
let listaAtual = [];
function destacarTexto(texto, busca) {
    if (!busca) return texto;
    const buscaEscapada = busca.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(buscaEscapada, 'gi');
    return texto.replace(regex, match => `<span style="font-weight:bold; color:#004aad;">${match}</span>`);
}
function gerarCardHTML(produto, textoBusca) {
    return `
        <div class="estilo-padrao-cards-infoprodutos elementos-fundo-borda">
            <div>
                <img src="${produto.imagem}" alt="icone-servico" class="estilo-padrao-capas-imagens">
                <div class="configurar-texto-padrao">
                    <h1 class="estilo-padrao-nome-infoproduto estilo-texto-modo-dark">${destacarTexto(produto.nome, textoBusca)}</h1>
                    <p class="estilo-padrao-texto-parcelamento texto-padrao-dois">${destacarTexto(produto.parcelamento, textoBusca)}</p>
                </div>
                <div class="configurar-divs-laterais-inline">
                    <div>
                        <span class="estilo-preco-off-padrao">
                            <span>
                                <del class="estilo-especifico-padrao-preco-antigo texto-padrao-dois">R$ ${produto.preco_antigo.toFixed(2).replace('.', ',')}</del> 
                                <span class="estilo-padrao-percentual-off texto-padrao-dois estilo-acessibilidade-dislexia">${destacarTexto(produto.desconto_off, textoBusca)}</span> 
                            </span>
                        </span>
                        <span class="configurar-preço-produto estilo-acessibilidade-dislexia estilo-texto-modo-dark"><sub>R$</sub>${destacarTexto(produto.preco_atual, textoBusca)}<sup>${destacarTexto(produto.preco_atual_decimal, textoBusca)}</sup></span>
                        <span class="configurar-avaliacao-padrao">
                            <span class="estilo-acessibilidade-dislexia">Avaliação</span> <br>
                            <span>
                                <span class="configurar-estrelas-avaliacao">
                                    <span class="material-symbols-outlined estilo-padrao-estrela texto-padrao-dois" onclick="window.location = '${produto.secao_comentario}'" title="Comentar Serviço">star_rate</span>
                                    <span class="material-symbols-outlined estilo-padrao-estrela texto-padrao-dois" onclick="window.location = '${produto.secao_comentario}'" title="Comentar Serviço">star_rate</span>
                                    <span class="material-symbols-outlined estilo-padrao-estrela texto-padrao-dois" onclick="window.location = '${produto.secao_comentario}'" title="Comentar Serviço">star_rate</span>
                                    <span class="material-symbols-outlined estilo-padrao-estrela texto-padrao-dois" onclick="window.location = '${produto.secao_comentario}'" title="Comentar Serviço">star_rate</span>
                                    <span class="material-symbols-outlined estilo-padrao-estrela texto-padrao-dois" onclick="window.location = '${produto.secao_comentario}'" title="Comentar Serviço">star_rate</span>
                                </span>
                            </span>
                        </span>
                    </div>
                    <div class="configurar-compra-agora">
                        <div id="configurar-icones-interativos">
                            <span class="material-symbols-outlined configurar-icones-padrao estilo-botao-dark-dois" onclick="eventoModalIndisponivel()" title="Marcar como Favorito">favorite</span>
                            <span class="material-symbols-outlined configurar-icones-padrao estilo-botao-dark-dois" onclick="window.location = '${produto.secao_comentario}'" title="Comentar Sobre Esse Serviço">chat</span>
                            <span class="material-symbols-outlined configurar-icones-padrao estilo-botao-dark-dois" onclick="eventoModalIndisponivel()" title="Compartilhar">send</span>
                        </div>
                        <a href="${produto.pagina_vendas}" class="configuracao-padra-botao-saiba-mais">
                            <button class='elementos-fundo-borda'>Contratar</button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
        `;
}
function renderizarProdutos(produtos, textoBusca = '') {
    listaAtual = produtos.sort((a, b) => b.id - a.id);
    totalVisiveis = CARDS_INICIAIS;
    renderizarVisiveis(textoBusca);
}
function renderizarVisiveis(textoBusca = '') {
    containerPai.innerHTML = '';
    const fatia = listaAtual.slice(0, totalVisiveis);
    fatia.forEach(produto => {
        containerPai.innerHTML += gerarCardHTML(produto, textoBusca);
    });
    const temMais = totalVisiveis < listaAtual.length;
    const temMenos = totalVisiveis > CARDS_INICIAIS;
    if (temMais || temMenos) {
        let botoesHTML = '<div id="controles-paginacao">';
        if (temMenos) {
            botoesHTML += `<button class="estilo-botao-padrao estilo-botao-dark-um" id="btn-mostrar-menos" onclick="mostrarMenos()">MOSTRAR MENOS</button>`;
        }
        if (temMais) {
            botoesHTML += `<button class="estilo-botao-padrao estilo-botao-dark-um" id="btn-mostrar-mais" onclick="mostrarMais()">MOSTRAR MAIS</button>`;
        }
        botoesHTML += '</div>';
        containerPai.innerHTML += botoesHTML;
    }
}
function mostrarMais() {
    totalVisiveis += CARDS_POR_PASSO;
    if (totalVisiveis > listaAtual.length) totalVisiveis = listaAtual.length;
    renderizarVisiveis();
    reaplicarModos();
}
function mostrarMenos() {
    totalVisiveis -= CARDS_POR_PASSO;
    if (totalVisiveis < CARDS_INICIAIS) totalVisiveis = CARDS_INICIAIS;
    renderizarVisiveis();
    reaplicarModos();
}
function reaplicarModos() {
    let caixa1 = document.getElementById('caixa-dark');
    let caixa2 = document.getElementById('caixa-dark-dois');
    if(caixa1.checked == true || caixa2.checked == true){
        eventoModoDarkDois();
        eventoModoDark();
    }
    if(window.document.getElementById('dislexia').checked == true){
        eventoModoDislexia();
    }
    if(window.document.getElementById('deuteranopia').checked == true){
        eventoModoDeuteranopia();
    }
    if(window.document.getElementById('tritanopia').checked == true){
        eventoModoTritanopia();
    }
    if(window.document.getElementById('voz').checked == true){
        eventoModoVoz();
    }
}
function eventoBarraPesquisa() {
    const textoBusca = document.getElementById('estilo-input-pesquisa').value.toLowerCase().trim();
    const palavrasBusca = textoBusca.split(/\s+/).filter(p => p.length > 0);
    const produtosFiltrados = todosServicosDigitais.filter(produto => {
        const camposParaBuscar = [
            produto.nome,
            produto.preco_atual,
            produto.preco_antigo.toString(),
            produto.desconto_off,
            produto.parcelamento,
            produto.beneficios,
            produto.categoria,
            produto.palavras_chave,
            produto.outros
        ].map(campo => campo.toLowerCase());
        return palavrasBusca.every(palavra =>
            camposParaBuscar.some(campo => campo.includes(palavra))
        );
    });
    renderizarProdutos(produtosFiltrados, textoBusca);
    if(window.document.getElementById('estilo-input-pesquisa').value.length > 0){
        window.document.getElementById('carrossel').style.display = 'none'
    } else {
        window.document.getElementById('carrossel').style.display = 'flex'
    }
    reaplicarModos();
}
renderizarProdutos(todosServicosDigitais);
function eventoBarraPesquisaMobile() {
    const textoBusca = document.getElementById('barra-pesquisa-mobile').value.toLowerCase().trim();
    const palavrasBusca = textoBusca.split(/\s+/).filter(p => p.length > 0);
    const produtosFiltrados = todosServicosDigitais.filter(produto => {
        const camposParaBuscar = [
            produto.nome,
            produto.preco_atual,
            produto.preco_antigo.toString(),
            produto.desconto_off,
            produto.parcelamento,
            produto.beneficios,
            produto.categoria,
            produto.palavras_chave,
            produto.outros
        ].map(campo => campo.toLowerCase());
        return palavrasBusca.every(palavra =>
            camposParaBuscar.some(campo => campo.includes(palavra))
        );
    });
    renderizarProdutos(produtosFiltrados, textoBusca);
    let caixa1 = document.getElementById('caixa-dark');
    let caixa2 = document.getElementById('caixa-dark-dois');
    if(caixa1.checked == true || caixa2.checked == true){
        eventoModoDarkDois();
        eventoModoDark();
    }
}
renderizarProdutos(todosServicosDigitais);