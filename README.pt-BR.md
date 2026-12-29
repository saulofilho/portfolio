# Portfólio · Saulo Filho

[English](README.md) · **Português**

Site pessoal de Saulo Filho: ferramentas de segurança para IA e web, firmwares para grooveboxes e um blog.

**No ar:** https://saulofilho.github.io/portfolio/

[![Site no ar](https://img.shields.io/badge/site-no_ar-0a0a0a)](https://saulofilho.github.io/portfolio/) ![Sem build](https://img.shields.io/badge/build-nenhum-0a0a0a) ![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-0a0a0a)

**Em resumo:** 95 projetos open source, 23 para clientes · 4 firmwares aceitos no [The Firmware Hub](https://thefirmwarehub.com/) · 7 pacotes no PyPI e no RubyGems · 13 papers · 2 palestras · HTML, CSS e JavaScript puros, sem build.

**Sumário:** [Seções](#seções) · [Work](#work) · [Lab](#lab) · [Retro](#retro) · [Pacotes](#pacotes) · [Textos](#textos) · [Contato](#contato) · [Cores](#cores) · [Blog](#blog) · [Arquivos](#arquivos) · [Rodar localmente](#rodar-localmente)

## Seções

- **About:** a home abre direto na apresentação.
- **Writing:** os 5 posts mais recentes do blog e as palestras. A lista completa fica em `blog.html`, agrupada por ano.
- **Work:** projetos agrupados em Advertising, Analysis and detection, Apps, Firmware (M-VAVE FM-1 e SMK-37 Pro), Games, Offensive, Planning and generation e Sound, em ordem alfabética.
- **Lab:** Papers, Pixel experiments e Studies, também em ordem alfabética.
- **Retro:** odes a máquinas antigas: o Commodore 64, as mesas de trabalho de 1984 e 1985, o editor de imagens dos anos noventa, o protetor de tela e o tocador de música de 1998, o PC e o gravador de CD de 1999, e o laptop preto de 2001.
- **Let’s connect:** LinkedIn, GitHub, CV, Writing e 押忍.
- **押忍** (`osu.html`): um terminal estilo Matrix que lê em voz alta o que o navegador entrega a qualquer site, sem pedir permissão: IP, provedor e cidade aproximada, sistema, GPU, tela, idioma e fuso, bateria, fontes instaladas, um ID de fingerprint e, ao vivo, cursor, cliques e teclas. No fim aparece o desenho em ASCII. Nada é guardado; só a consulta de IP sai do navegador (geojs.io, com ipwho.is e ipinfo.io de reserva). Enter ou espaço pulam a animação, Esc volta para a home.

## Work

Os grupos e os projetos dentro deles estão em ordem alfabética.

### Advertising (the old days)

- **Absolut**: conceito de embalagem: frutas em bandejas transparentes no formato da garrafa.
- **Barber**: um site para assistir a entrevistas de emprego feitas numa barbearia e contratar os candidatos.
- **Kibon**: key visual em 3D: um picolé plantado num vaso e regado.
- **Kibon Clock**: um relógio-picolé instalado numa praça de Campinas.
- **Saraiva Pocket Books**: anúncio impresso: Vinte Mil Léguas Submarinas bordado num bolso de jeans.
- **Uber**: UberTRIO, uma promoção dentro do app da Uber.

### Analysis and detection

- [agent-eval-loop](https://saulofilho.github.io/agent-eval-loop/): um ciclo local para melhorar agentes de LLM: coleta traces, pontua, monta datasets, roda a suíte contra o agente de verdade, muda o prompt e compara. Um arquivo SQLite no seu projeto, sem conta, e um plugin (MCP e skills) para agentes de código. Em andamento.
- [DIALECT](https://saulofilho.github.io/DIALECT/): encontra onde um repositório discorda de si mesmo sobre a versão do Node: .nvmrc, package.json, Docker, CI e a documentação. Pode reprovar o build quando há divergência e desenha o repositório como uma cidade em que cada conflito é um muro vermelho.
- [Exposure Canary](https://saulofilho.github.io/exposure-canary/): planta canary tokens (URL, DNS, e-mail) em ativos seus e avisa quando, e de qual origem, cada um foi tocado.
- [secscan (Python)](https://github.com/saulofilho/secscan-python): a versão em Python do mesmo motor, com as mesmas regras, notas e relatórios. [![PyPI](https://img.shields.io/pypi/v/secscan-sast?label=PyPI&color=0a0a0a)](https://pypi.org/project/secscan-sast/)
- [secscan (Ruby)](https://github.com/saulofilho/secscan-ruby): um motor de análise estática como gem e CLI em Ruby: segredos fixos no código e caminhos sensíveis de API em JavaScript e TypeScript, uma nota de risco, relatórios SARIF com os valores mascarados e um bloqueio no CI. [![RubyGems](https://img.shields.io/gem/v/secscan?label=RubyGems&color=0a0a0a)](https://rubygems.org/gems/secscan)
- [WebAudit Pro](https://webauditpro.ai.studio/): audita um site em segurança, SEO, performance, acessibilidade e privacidade, com relatórios e diffs visuais.

### Apps

- [BURN-IN](https://saulofilho.github.io/BURN-IN/): solte qualquer marca e ela volta como a vinheta de uma megacorporação cyberpunk dos anos 1980 num CRT cansado: grade de fósforo, linhas de varredura, RGB desalinhado, brilho estourado, rasgos de tracking e o nome frio de uma divisão embaixo. Nada sai do navegador.
- [Cellframe](https://saulofilho.github.io/cellframe/): um kit de TUI para a web sem framework: caixas, tabelas, barras, sparklines, spinners, botões e janelas desenhados com caracteres de caixa e de bloco, medidos em células monoespaçadas inteiras. A marcação é sempre a mesma e o tema dá a aparência.
- [CÉU E MAR](https://saulofilho.github.io/CEU-E-MAR/): o tempo e a maré em pixel art, para qualquer cidade: arraste pelas horas, e a luz, o céu e o mar acompanham o dia do lugar. Dez dias de previsão, nove de maré e 114 cenas desenhadas por código. Vira app e abre sem internet.
- [CHROME BLEED](https://saulofilho.github.io/chrome-bleed/): seis loops em WebGL ao vivo numa página preta, em que cada forma escorre num espectro completo. Dá para editar cada loop no navegador e exportar como GIF sem emenda.
- [GENERATION LOSS](https://saulofilho.github.io/generation-loss/): passa fotos e vídeos por equipamento de vídeo simulado no navegador: uma câmera digital e o seu codec, um sinal NTSC, uma fita VHS num videocassete cansado, uma TV com defeito e um CRT. Cada etapa simula o aparelho, então os defeitos se somam como nos de verdade. Em planejamento.
- [LAGERSTÄTTE](https://saulofilho.github.io/LAGERSTATTE/): um vale do Cretáceo que você observa por gerações: manadas pastam, predadores caçam, ninhos eclodem e os mortos viram fóssil na camada de rocha daquele ano, enquanto as características mudam por herança. Você mantém o caderno de um paleontólogo e escava os estratos. Em andamento.
- [MaréSegura](https://mare-segura.ai.studio/): previsão de marés em tempo real, dados do oceano ao vivo, alertas de folga sob a quilha e cartas náuticas que funcionam totalmente offline.
- [SCRYER](https://saulofilho.github.io/scryer/): um visualizador de feedback de vídeo no navegador: dois canais, um loop de feedback com cara de analógico na GPU, modulação que reage ao áudio, MIDI learn e um gravador que devolve a própria saída para a entrada.

<!-- Client work, hidden for now

### Client work (Buena Vista Lab)

Trabalhos freelance pelo meu estúdio, [Buena Vista Lab](https://buenavistalab.com/). Clientes incluem Polícia Federal, Kibon, Uber, Gillette, Brastemp, Saraiva, Absolut e Deco Capinhas.

- [Bad Company](https://github.com/saulofilho/badcompany): site de um estúdio criativo: branding, conteúdo e consultoria (site, full stack).
- [Bendito Cheiro Art](https://github.com/saulofilho/benditocheiro): site de uma marca de artesanato (Netlify CMS, full stack).
- [Botanic Daily Data](https://github.com/saulofilho/green-home): app para montar seu próprio banco de dados da colheita, registrando e analisando os insumos (app, full stack).
- [Brastemp B.blend Cápsulas](https://loja.bblend.com.br/): loja das primeiras cápsulas de drinks alcoólicos do Brasil (VTEX, full stack).
- [Brastemp B.blend Máquinas](https://loja.bblend.com.br/maquinas): loja da máquina B.blend, que faz drinks, sucos e refrigerantes a partir de cápsulas (VTEX, full stack).
- [DecoSkin](https://www.deco.com.br/): capinhas, películas e acessórios para celular (VTEX, full stack).
- [FECMT](https://fecmt.org.br/): notícias e serviços da FECMT, a Federação de Educação e Cultura de Mato Grosso (Netlify CMS, full stack).
- [FFWD](https://ffwd.com.br/): site de agência com cases, como os 50 anos da Malwee (Netlify CMS, full stack).
- [instaxmmrs](https://github.com/saulofilho/instaxmmrs): um mural de fotos instantâneas (Netlify CMS, full stack).
- [Jessyca Creative](https://jessycasilva.work/): portfólio de uma criativa (Netlify CMS, full stack).
- **LAR Home Decor**: loja de decoração (Shopify, full stack).
- [Manual do Customer Success](https://manual-customer-success.vercel.app/): landing page de um curso online baseado no livro de Hiram Damin (landing page, full stack).
- **ProductLab**: landing de uma plataforma de vendas para marcas pequenas venderem como os grandes players (Shopify, front end).
- [Santa Contabilidade](https://santacontabilidade-pagina-de-materiais.netlify.app/): site de um escritório de contabilidade digital (Netlify CMS, full stack).
- [spdwd](https://github.com/saulofilho/spdwd): site da marca Speedweed (site, full stack).
- [WOGO Filmes](https://wogofilmes.com.br/): site de uma produtora de vídeo (Netlify CMS, full stack).
- [ZineTrip](https://github.com/saulofilho/zinetrip): um zine para rolar a tela (Netlify CMS, full stack).

-->

### Firmware (M-VAVE FM-1 e SMK-37 Pro)

- [Afterglow](https://saulofilho.github.io/afterglow-fm1/): um visualizador ao vivo para qualquer FM-1: som, notas, clock e botões, desenhados como painéis de linhas diagonais que caem. Em andamento.
- [BAILE](https://saulofilho.github.io/baile-fm1/): um tracker de funk: tamborzão, Volt Mix, funk 150, mandelão e brega funk, seis faixas, patterns encadeados numa música e 64 efeitos ao vivo. [![Firmware Hub](https://img.shields.io/badge/Firmware_Hub-%E2%9C%93-0a0a0a)](https://thefirmwarehub.com/firmware/baile/)
- [COLD CASE](https://saulofilho.github.io/cold-case-fm1/): lo-fi noir: uma cidade em preto e branco na chuva, desenhada em 1-bit, onde uma banda de jazz noir toca o caso e cada parte da música é uma cena. Em andamento.
- [COQUÍ](https://saulofilho.github.io/coqui-fm1/): uma groovebox latina: congas, bongôs, timbales, güiro e clave, mais um botão HUMAN que solta a mão do sequenciador. [![Firmware Hub](https://img.shields.io/badge/Firmware_Hub-%E2%9C%93-0a0a0a)](https://thefirmwarehub.com/firmware/coqui/)
- [FLIPERAMA](https://saulofilho.github.io/fliperama-fm1/): um fliperama de bairro dentro do FM-1: seis chips de som, cada um com um jogo original que a própria música joga. Em desenvolvimento inicial.
- [GL!TCH](https://saulofilho.github.io/glitch/): uma groovebox neon-noir com seis escalas cyber e sete fontes de som. Roda no navegador, sem precisar do aparelho. [![Firmware Hub](https://img.shields.io/badge/Firmware_Hub-%E2%9C%93-0a0a0a)](https://thefirmwarehub.com/firmware/glitch/)
- [Medieval Monsters Sounds](https://saulofilho.github.io/medieval-monsters-sounds/): uma groovebox em que os monstros das margens de um livro medieval tocam na banda. A tela é um fólio iluminado, e cada fera só se mexe quando a sua faixa soa. [![Firmware Hub](https://img.shields.io/badge/Firmware_Hub-%E2%9C%93-0a0a0a)](https://thefirmwarehub.com/firmware/medievalmonsterssounds/)
- [RIDDIM](https://saulofilho.github.io/riddim-fm1/): um firmware de roots reggae: one drop, rockers, steppers e dub, uma banda inteira sintetizada no FM-1 e uma mesa de dub para fazer a versão enquanto a música toca.
- [SANFONA](https://github.com/saulofilho/sanfona-firmware): transforma o teclado M-VAVE SMK-37 Pro numa sanfona de forró: as teclas são a mão direita, os pads os baixos e um fader o fole, com um trio de zabumba e triângulo. Em planejamento.
- [Spectral Relief](https://saulofilho.github.io/spectral-relief/): um estudo de visualizador de música para sintetizadores: o espectro do som desenhado como uma cordilheira em meio-tom, para o FM-1 e o Ableton Live.
- [synth-firmware](https://saulofilho.github.io/synth-firmware/): um plugin do Claude Code que empacota o método do COQUÍ para criar o próximo firmware do FM-1.

### Games

[Escolha um na prateleira da GAME PARADISE](https://saulofilho.github.io/game-paradise/), uma locadora dos anos 90: leve a caixa ao balcão, leia o verso e jogue.

- [BIG GLOVES](https://saulofilho.github.io/big-gloves/): uma ode ao Bruisers 2D Boxing: boxe em pixels visto de lado, um ringue só. Doze lutadores, cinco golpes e três estilos, dois jogadores no mesmo teclado, e uma subida contra dez adversários em que o estrago fica com você.
- [BIG HELMETS](https://saulofilho.github.io/BIG-HELMETS/): uma ode ao Legend Bowl: futebol americano em pixels visto de cima, onze de cada lado. Oito clubes, doze jogadas de ataque, uma copa em três rodadas, e chuva e neve que mudam o comportamento da bola e dos jogadores.
- [BIG SKATES](https://saulofilho.github.io/big-skates/): uma ode ao NHL ’94: hóquei em pixels, seis de cada lado, em que o chute de primeira ainda é o melhor do jogo. Oito clubes, playoffs, disputa de pênaltis, dois jogadores no mesmo teclado e uma máquina que limpa o gelo entre os períodos.
- [BIG SNEAKERS](https://saulofilho.github.io/big-sneakers/): uma ode ao Hoop Land: basquete em pixels, cinco de cada lado, com uma bola de verdade batendo num aro de verdade, que gira, rola e escapa por motivos que dá para ver. Oito clubes, uma temporada com final e dois jogadores no mesmo teclado.
- [BURY ME TWICE](https://saulofilho.github.io/bury-me-twice/): pinball de terror em pixels, em que a bola é uma caveira, os flippers são ossos de braço e o ralo tem dentes. Uma mesa alta em três andares, com cemitério, bosque e catedral: quebre três selos e depois o coração.
- [CIDADE DA GAROA](https://saulofilho.github.io/GAROA/): você assume a prefeitura de uma São Paulo que já alaga, já ferve e já dá medo, num mapa com os rios e distritos de verdade. Abra córregos enterrados, plante sombra e ilumine ruas antes que a cidade desmonte; se der certo, a garoa volta. Em português e inglês.
- [COLD DECK](https://saulofilho.github.io/cold-case-fm1/cold-deck/play/): paciência Klondike na cidade do COLD CASE, com um baralho de 52 cartas em pixel art: as figuras são os personagens dos casos, e cada partida é um número de caso.
- [f14](https://saulofilho.github.io/f14/): uma ode ao Fleet Defender, o simulador de F-14 de 1994: decole da catapulta, encontre os bombardeiros bem longe com mísseis Phoenix e depois pouse no porta-aviões. Dois assentos, treino, duas campanhas e nota para cada pouso.
- [Hound.exe](https://saulofilho.github.io/hound-exe/): um metroidvania de ação em 1-bit dentro de um computador infectado. Você é o cão do scopehound, farejando e caçando bugs pasta por pasta até o kernel. Previsto para a Steam.
- [HOUSE MONEY](https://saulofilho.github.io/HOUSE-MONEY/): uma ode aos jogos de cassino e a três filmes de assalto, no vermelho, preto e branco dos cartazes. Três cassinos, seis jogos com probabilidades de verdade e uma equipe de treze pessoas para reunir. Só fichas de brincadeira. Em inglês.
- [LONGER DOG](https://saulofilho.github.io/LONGER-DOG/): uma ode ao jogo da cobrinha, com uma dachshund. Ela cava o jardim atrás de um osso, uma bola ou um gatinho, e tudo o que encontra a deixa mais comprida.
- [MATCH POINT](https://saulofilho.github.io/MATCH-POINT/): tênis numa quadra azul de jardim, no fim da tarde, pintado inteiro em código. Cinco quadras que mudam o quique, cinco golpes, dois jogadores no mesmo teclado e o placar pintado na grama. Em inglês.
- [MEGAVOLLEY](https://saulofilho.github.io/megavolley/): uma ode ao Super Volleyball, o fliperama de 1989: vôlei em pixels, seis de cada lado, visto de lado. Três saques, cinco jogadas, quatro ataques, uma turnê por sete ginásios e dois jogadores no mesmo teclado.
- [Mesa de Lata](https://saulofilho.github.io/mesa-de-cartas/): um boteco em pixel art com cinco mesas de baralho: truco, paciência, escopa, pife e buraco. As figuras do baralho são doze bichos brasileiros, e são eles que jogam com você.
- [NOBODY JUMPED](https://saulofilho.github.io/nobody-jumped/): uma ode ao jogo de quebra-cabeça de 1991 sobre bichinhos que andam até alguma coisa parar o passo, e um pedido de desculpas aos animais. Uma equipe de filmagem espera na beira do penhasco, e a sua tarefa é mandá-la para casa sem nada: nove tomadas, oito habilidades e nenhuma bomba.
- [OSS CHESS](https://saulofilho.github.io/oss-chess/): xadrez de samurais em pixel art, uma ode ao Battle Chess. Regras completas, cinco adversários, e cada captura é um duelo: são trinta, um para cada par de atacante e vítima. Os dois lados se curvam antes.
- [PAPER DOG](https://saulofilho.github.io/paper-dog/): uma ode ao Paperboy, com uma cachorra na bicicleta. Ela tem sete dias, vinte casas e uma cesta de jornais, e metade da rua está esperando o seu.
- [THE CHASE](https://saulofilho.github.io/cold-case-fm1/the-chase/): um jogo de perseguição escondido no firmware COLD CASE: a estrada vira a cada troca de acorde do seu próprio pattern e você dirige no tempo da música para não perder as lanternas do suspeito. A página tem um esboço jogável.
- [THE FILES](https://saulofilho.github.io/cold-case-fm1/the-files/play/): um quebra-cabeça noir no navegador: oito casos arquivados, contados em cenas fora de ordem. Remonte cada noite de ouvido, porque a banda só flui na ordem certa, ache a prova vermelha e acuse.
- [TILT](https://saulofilho.github.io/cold-case-fm1/tilt/): pinball noir na cidade do COLD CASE, em que o alvo é sempre o que está vermelho. São seis cenas numa noite, e depois o homem foge e se esconde pela mesa com três bolas atrás dele. A banda improvisa, a bola toca junto e os flippers são cigarros.

### Offensive (só com autorização)

- [Caipora](https://saulofilho.github.io/caipora/): red teaming de LLMs e agentes com sotaque brasileiro: ataques em português, detecção de CPF, CNPJ e Pix, um honeypot de agentes e auditoria de servidores MCP.
- [hackbot](https://saulofilho.github.io/hackbot/): um agente ReAct que escolhe ferramentas de segurança contra um alvo autorizado, com guarda de escopo e botão de desligar.
- [pentest-harness](https://saulofilho.github.io/pentest-harness/): orquestração com LangGraph para trabalho de AppSec autorizado, com guarda de escopo, aprovação humana e dry-run ligado por padrão.
- [scopehound](https://saulofilho.github.io/scopehound/): um agente de pentest com humano no loop. Escopo e limites ficam numa camada que o modelo não alcança, e toda ação é registrada.

### Planning and generation (sem LLM)

- [agent-eval-planner](https://saulofilho.github.io/agent-eval-planner/): lê o contrato de um agente (system prompt, ferramentas, regras de fora do escopo) e monta um pacote de evals: prompts de ataque, critérios de passa/falha, uma suíte JSONL e correções. [![RubyGems](https://img.shields.io/gem/v/agent_eval_planner?label=RubyGems&color=0a0a0a)](https://rubygems.org/gems/agent_eval_planner)
- [agent-eval-planner-python](https://saulofilho.github.io/agent-eval-planner-python/): a versão em Python, com a mesma saída. Também roda no GitHub Actions. [![PyPI](https://img.shields.io/pypi/v/agent-eval-planner?label=PyPI&color=0a0a0a)](https://pypi.org/project/agent-eval-planner/)
- [routes_api_spec_generator](https://saulofilho.github.io/routes_api_spec_generator/): lê as rotas e os controllers de uma API Rails e escreve request specs do rswag. Não precisa de arquivo OpenAPI. [![RubyGems](https://img.shields.io/gem/v/routes_api_spec_generator?label=RubyGems&color=0a0a0a)](https://rubygems.org/gems/routes_api_spec_generator)
- [security-pentest-planner](https://saulofilho.github.io/security-pentest-planner/): transforma specs OpenAPI, código ou design docs num plano de pentest: vetores de ataque, payloads, correções e RFCs para os itens estruturais. [![RubyGems](https://img.shields.io/gem/v/security_pentest_planner?label=RubyGems&color=0a0a0a)](https://rubygems.org/gems/security_pentest_planner)
- [security-pentest-planner-python](https://saulofilho.github.io/security-pentest-planner-python/): a versão em Python: escopo, engajamento, riscos do contrato, plano, correções e RFCs seletivos. [![PyPI](https://img.shields.io/pypi/v/security-pentest-planner?label=PyPI&color=0a0a0a)](https://pypi.org/project/security-pentest-planner/)

### Sound

- [16K of Air](https://saulofilho.github.io/16k-of-air/): um estudo do sampling do começo dos anos 1980, no navegador. Um som são 16.384 bytes de 8 bits: desenhe, abra de um arquivo ou separe em harmônicos, veja como uma paisagem e toque em oito placas de voz, com uma página de padrões que salva em WAV.
- [DISCO NOISE](https://saulofilho.github.io/disco-noise/): ruído de vinil para tocar junto com a sua música: comece uma faixa em qualquer lugar, desça a agulha aqui e ouça os dois. O nome do álbum define onde o disco está riscado, e cada risco estala quando passa pela agulha.
- [NIGHT SHIFT](https://saulofilho.github.io/NIGHT-SHIFT/): uma esquina em pixel art onde são sempre umas 2 da manhã, com uma banda de jazz tocada pelo mundo real: terremotos no baixo, chuva na bateria, tempestades solares no vibrafone e vento no trompete com surdina. Quanto mais estranha a noite, mais janelas acesas.
- [READING FRAME](https://saulofilho.github.io/reading-frame/): toca genes de verdade como música no navegador: três letras formam um número, três números formam uma nota. Abre com quatro genes humanos num filme de sequenciamento, cada um em um loop que se desencontra dos outros.
- [SOUND PROOF](https://saulofilho.github.io/SOUND-PROOF/): solte uma música, escolha um trecho e uma paleta e baixe o pôster do som em PNG: um espectrograma em que as notas desenham degraus e a bateria desenha listras. Aperte Play e a imagem se revela junto com o som. A sua música nunca é enviada para a internet.
- [SOUR-SQUARES](https://saulofilho.github.io/SOUR-SQUARES/): uma pequena groovebox de acid no navegador: uma linha de acid, seis peças de bateria, uma página. Os blocos grandes são o padrão, espremer o limão muda três coisinhas, e um link leva a música inteira.
- [SYNTH DESK](https://saulofilho.github.io/synth-desk/): aprenda a montar uma mesa de sintetizadores no navegador: ligue cabos entre os aparelhos desenhados e um juiz diz se a conexão funciona, e por quê. Em andamento.
- [SYSTEM BREAKER](https://saulofilho.github.io/system-breaker/): um estúdio de música em modo texto, para navegadores de computador: 16 trilhas, 17 motores de som, 150 presets, um mixer com efeitos e um gerador que escreve padrões e músicas inteiras, com um núcleo em C++ compilado para WebAssembly. Em andamento.

## Lab

Estudos, experimentos e papers, em ordem alfabética.

### Papers

[Leia os treze na estante](https://saulofilho.github.io/my-library/): cada paper é um livro de couro que abre sobre uma mesa, com o que ele mediu gravado em ouro na lombada.

- [ACID ENGINEER: One Synthesizer Core, Two Shells, and a Filter With a Face](https://saulofilho.github.io/acid-engineer/paper/): um núcleo de sintetizador em C++ compartilhado por uma página no navegador e um plugin de DAW, e um rosto cuja boca é a curva real do filtro.
- [Caipora: Red Teaming de LLMs, Agentes e Servidores MCP com Foco no Brasil](https://saulofilho.github.io/caipora/paper/): artigo em português, no modelo da SBC, que mede a própria ferramenta de red teaming em alvos de comportamento conhecido, corrige os quatro defeitos que encontra e mede de novo.
- [COLD CASE: A Noir Band and the City It Plays, on a Small Synthesizer](https://saulofilho.github.io/cold-case-fm1/paper/): artigo técnico sobre um firmware lo-fi noir para o M-VAVE FM-1 em que todo movimento na tela vem da música.
- [Exposure Canary: A Small Registry for Canaries on Assets You Own, and What Its Alerts Mean](https://saulofilho.github.io/exposure-canary/paper/): artigo técnico que mede um registro de canary tokens com eventos de resposta conhecida, corrige as falhas que encontra, entre elas iscas perdidas, e mede de novo.
- [GERMINATE: A Baião That Grows in 252 Bytes](https://saulofilho.github.io/germinate-c64/paper/): artigo técnico sobre uma intro de 252 bytes para o Commodore 64 em que um único relógio e um único LFSR comandam a música e um autômato celular de mil árvores.
- [Hound.exe: No Way Through, Said the Model](https://saulofilho.github.io/hound-exe/docs/paper/): artigo técnico que testa o programa que promete que as salas de um jogo não têm atalhos. No jogo real, 7 das 25 rotas que ele chama de impossíveis se abrem, 3 delas só com um golpe de inimigo.
- [LAGERSTÄTTE: A Seeded Cretaceous Valley That Lays Down Its Own Fossil Record](https://saulofilho.github.io/LAGERSTATTE/paper/): artigo técnico sobre um ecossistema no navegador que é função pura de uma semente, medido em 500 anos e 20 sementes, cujas mortes viram as camadas da própria rocha.
- [paper-kit: Stating a Number Twice, and What a Source Check Misses](https://saulofilho.github.io/paper-kit/paper/): artigo técnico que planta 3.479 erros em cópias de treze papers. A ferramenta que os montou percebeu 40,2% dos decimais errados e nenhum número puxado da chave errada; depois do conserto, percebe 99,8% desses.
- [pentest-harness: A Written Scope as Code, and Where It Is Enforced](https://saulofilho.github.io/pentest-harness/paper/): artigo técnico que mede uma guarda de escopo para pentests autorizados contra a própria documentação, descobre que o comando run nunca a chama, corrige as falhas e mede de novo.
- [Prompt PT-BR: “Quando” custa menos que “qd”: contagem de tokens de prompts em português brasileiro](https://saulofilho.github.io/prompt-engineering-ptbr/docs/paper/): artigo em português, na norma ABNT, que conta quanto doze prompts custam em tokens: 12,8% a mais que em inglês, e nenhuma economia ao tirar acentos ou abreviar.
- [scopehound: One Way Out, and the Tools That Go Around It](https://saulofilho.github.io/scopehound/paper/): artigo técnico que testa oito formas de sair do escopo de um pentest em quatro clientes, encontra duas falhas na proteção, corrige uma e mede de novo.
- [Spectral Relief: The Dots Move, the Tone Stays: An Integer Port of a Printed Spectrogram](https://saulofilho.github.io/spectral-relief/docs/paper/): artigo técnico que dá os mesmos espectros ao motor em ponto flutuante e ao porte com inteiros, mede o que se mantém e encontra um marcador de pico que trava em notas graves e fortes.
- [synth-firmware: A Firmware Method Packaged for a Coding Agent, and a Test of Its Rules](https://saulofilho.github.io/synth-firmware/paper/): artigo técnico que testa as regras de chip de um plugin do Claude Code no compilador de verdade, descobre que duas são amplas demais, corrige as regras e o linter e mede de novo.

### Pixel experiments

- [AGAR](https://saulofilho.github.io/AGAR/): espécimes de cultura procedurais: manchas, estrelas, anéis, vermes e colônias em dither, crescidos célula por célula e impressos em cinco cores sobre papel creme, às vezes fora de registro. Um catálogo, um gerador com exportação em PNG e SVG e seis layouts de pôster.
- [ASCII///LAB](https://saulofilho.github.io/ascii/): transforma imagens, GIFs animados, vídeo e a sua webcam em arte ASCII no navegador, e exporta como texto, PNG ou GIF animado.
- [DITHER FLORA](https://saulofilho.github.io/flora/): espécimes em pixel que crescem a partir de código: manchas, estrelas, espirais, explosões e células desenhadas por campos escalares, faixas de contorno e dither ordenado numa grade minúscula. Nenhuma imagem pronta; cada sorteio é um espécime novo.
- [Filtro EGA Dither](https://saulofilho.github.io/filtro-ega-dither/): transforma fotos em arte de jogo de PC do fim dos anos 80: pixels altos 1:2, paleta curta magenta e dither em xadrez.
- [HIGH WATER](https://saulofilho.github.io/high-water/): nove pequenas cenas de água para brincar, desenhadas por software em 256 cores e 320 × 224: piscina, oceano, barco, tambor, recife, mesa de hóquei e outras. Um estudo de como as demos de Sega 32X do Wombletook poderiam funcionar.
- [HOLOTYPE](https://saulofilho.github.io/holotype/): 9.999 espécimes gerados, um para cada número: forma, tintas, raridade e um nome latino inventado saem do número, na frente e no verso do cartão. No começo do desenvolvimento.
- [MISPRINT](https://saulofilho.github.io/MISPRINT/): elementos de impressão desenhados por código: cada um separado em chapas amarela, azul, preta e vermelha, cada chapa com o seu próprio retículo de dither, gasta em manchas e fora de registro. Exporta PNG ou SVG em camadas, um grupo por tinta.
- [PORE](https://saulofilho.github.io/PORE/): espécimes porosos em 3D (giroides, discos furados, membranas esticadas, cascas de células) renderizados com raymarching em WebGL e impressos em 1 bit, cada um mostrado de três jeitos: em dither sobre papel, em tinta sobre fundo escuro e em linhas de contorno.
- [RASTER GIF](https://saulofilho.github.io/raster-gif/): faz GIFs em loop com raster glitch no navegador: listras de moiré, paleta minúscula, barras pretas de sincronia e linhas rasgadas.
- [RELIC_DITHER](https://saulofilho.github.io/relic-dither/): transforma uma foto em fichas de arquivo em dither de 1 bit: fichas de catálogo e de testemunha, uma tira de figuras, um tríptico, uma folha de contato ou uma prancha só, em uma tinta sobre papel liso, com legendas em bitmap e linhas de procedência inventadas. Nada é enviado para fora.
- [SELVAGE](https://saulofilho.github.io/SELVAGE/): padrões de plantas em ponto contado que crescem de uma semente, no espírito das barras de bordado popular: mostruários, trepadeiras, campinas e estampas corridas. Dá para exportar o módulo que se repete em SVG ou PNG, ou ligar o gráfico e bordar a partir dele.
- [SPARE PARTS](https://saulofilho.github.io/spare-parts/): uma caixa aleatória de formas vetoriais em dither, desenhadas por código: contas, pixels, barras, traços e contornos em cinco tintas sobre papel creme. Dá para abrir cada peça pelas camadas de tinta, montar pôsteres com elas e exportar em SVG ou PNG.
- [STAGE SELECT](https://saulofilho.github.io/stage-select/): solte qualquer imagem e ela vira um cenário de fliperama em pixel art que rola na tela: recortada em 384 × 224, reduzida a uma paleta tirada da própria foto, dividida em camadas de paralaxe, com torcida, nuvens e uma moldura na frente. A imagem não sai do navegador. Em andamento.
- [WEB-GALAXY](https://saulofilho.github.io/WEB-GALAXY/): a Via Láctea, 24 estrelas reais, o sistema solar e seus planetas em pixel art, para atravessar voando. Os planetas estão onde estão hoje, e cada um toca uma nota ao dar a volta. Sem bibliotecas nem imagens: cada pixel é calculado.

### Studies

- [ACID ENGINEER](https://saulofilho.github.io/acid-engineer/): um sintetizador de estudo para entender como funcionam os synths modernos de vários motores: um único núcleo em C++ que toca no navegador via WebAssembly e numa DAW como plugin VST3/AU. Glitch, acid e anos 1970. Em andamento.
- [BLACK BOX](https://saulofilho.github.io/black-box/): abre a caixa-preta do agente: lê transcrições do Claude Code e mostra o trabalho como um engenheiro veria, com a fase em que o agente estava, o que ele leu antes de mudar alguma coisa, onde quebrou e como foi consertado. O parser, a linha do tempo e o replay não usam IA. Em andamento.
- [ESTANTE](https://saulofilho.github.io/my-library/): treze papers técnicos encadernados em couro numa estante de biblioteca escura, com o que cada um mediu gravado em ouro na lombada. Clique num livro e ele voa até a mesa, abre a capa e vira as páginas de verdade do paper. Em inglês e português.
- [FACEPLATE](https://saulofilho.github.io/faceplate/): um estudo de painéis de som em 3D: uma voz de sintetizador, um mixer de quatro canais, um equalizador de dez bandas e um receiver, ligados em série, com todos os botões, faders, teclas e chaves funcionando. Aponte para qualquer peça para ler por que ela é daquele jeito.
- [GAME PARADISE](https://saulofilho.github.io/game-paradise/): uma locadora de games dos anos 90 em pixel art, com vinte jogos meus nas prateleiras em sete tipos de caixa, da fita cassete ao CD-ROM. Aponte para uma caixa e o jogo aparece na TV; leve ao balcão, gire e jogue. Em inglês.
- [LEARN TO FLY](https://saulofilho.github.io/learn-to-fly/): cockpits de avião em pixel art que funcionam, feitos para aprender: três comerciais (Airbus A320, Boeing 737-800, Embraer E190) e quatro militares (F-14A Tomcat, A-29 Super Tucano, F-5E Tiger II, Mirage III), cada um do avião apagado no pátio até o pouso e de volta ao escuro. Um guia mostra um controle por vez e espera você usar. Em inglês e português.
- [O rito](https://saulofilho.github.io/rito-academico/): um guia aberto sobre como se forma uma pesquisadora ou um pesquisador no Brasil, da iniciação científica ao pós-doutorado: as etapas, as bolsas, o funil nos dados públicos da CAPES e do CNPq e as regras que ninguém escreve. Em andamento.
- [paper-kit](https://saulofilho.github.io/paper-kit/): artigos técnicos a partir de HTML, no visual ACM SIGGRAPH dos anos 1990 ou na norma ABNT, com figuras geradas por script e conferência de que todo número tem fonte. Também é uma skill do Claude Code.
- [prompt-engineering-ptbr](https://saulofilho.github.io/prompt-engineering-ptbr/): prompts escritos em português são legítimos e não precisam de tradução para serem levados a sério.
- [Software Engineer Atlas](https://saulofilho.github.io/software-engineer-txt/): mais de 160 notas de estudo de engenharia de software ligadas entre si, de algoritmos e system design a MCP e LGPD, com exemplos, armadilhas, trilhas de estudo, um mapa e busca no texto inteiro.
- [support-your-localhost](https://saulofilho.github.io/support-your-localhost/): um hub de ferramentas de segurança que rodam 100% na sua máquina. Sem nuvem, sem conta, sem enviar seus alvos para ninguém.
- [the informatico](https://saulofilho.github.io/the-informatico/): uma emissora de TV bem pequena, comandada por uma flor: uma televisão antiga que passa filmes curtos sobre os projetos desta página, com links para experimentar.
- [VIBES](https://saulofilho.github.io/vibes/): manchas de cor com grão, em movimento, num único arquivo WebGL2 sem imagens: um estudo do fundo da capa do livro Vibes em Análise, com dez paletas e exportação em PNG. Projeto pessoal, sem ligação com os autores ou a editora.

## Retro

Odes a máquinas antigas, em ordem alfabética. Nenhuma delas é um emulador.

- [128 KBPS](https://saulofilho.github.io/128-kbps/): uma ode ao pequeno tocador de música de 1998: skins, equalizador, playlist e visualizador. A taxa de bits é um botão de verdade: um pequeno codec roda enquanto você ouve, e o LOST toca só o que foi jogado fora.
- [Back to 1985](https://saulofilho.github.io/back-to-1985/): uma ode ao desktop de janelas de 1985, feita do zero para o navegador: janelas lado a lado que nunca se sobrepõem, 640 × 350 em preto e branco puro, com fonte, ícones e ponteiro próprios. Não é um emulador. Em andamento.
- [GERMINATE](https://saulofilho.github.io/germinate-c64/): uma intro de 256 bytes para o Commodore 64: um baião que brota de uma semente. Roda num C64 de verdade, no VICE e no navegador. Em andamento.
- [Hello 1984](https://saulofilho.github.io/hello-1984/): uma ode à mesa de trabalho de 1984, feita do zero para o navegador: uma barra de menus, janelas que se empilham como papel, um Finder com discos e Lixo, oito acessórios de mesa, um programa de pintura e um editor de texto, em um bit numa tela de 512 × 342. Não é um emulador.
- [IDLE REEF](https://saulofilho.github.io/idle-reef/): uma ode ao protetor de tela submarino de 1998, com a regra antiga: o recife só aparece se você não fizer nada e, quanto mais você espera, melhor a companhia. Qualquer tecla, clique ou toque no mouse acaba com ele.
- [Lab Pad](https://saulofilho.github.io/labpad/): uma ode ao ThinkPad e às máquinas pequenas de 2001: um laptop preto em 3D com o pino vermelho no meio das teclas. Abra a tampa, ele liga e deixa você num terminal de chat.
- [OREN BURNING ROM](https://saulofilho.github.io/burning-rom/): uma ode a gravar CDs em 1999: a barra de capacidade, o log, o buffer e uma Roma em pixels que queima junto com o disco. Você fica com a rabeca, mas cada nota gasta buffer e, no zero, o CD vira porta-copo.
- [PRESS F1](https://saulofilho.github.io/press-f1/): uma ode ao teste de inicialização de um PC do verão de 1999: a contagem da memória, os drives respondendo um a um, o bipe único, o CMOS Checksum Bad e a tela azul do Setup atrás do F1.
- [UNTITLED-1](https://saulofilho.github.io/UNTITLED-1/): uma ode ao editor de imagens dos anos noventa: dezesseis ferramentas, camadas, histórico e filtros, numa página branca com o pincel já na mão. Abre e salva arquivos .psd de verdade, e nada é enviado para a internet.

## Pacotes

Ferramentas que dá para instalar direto de um registro de pacotes:

| Pacote | Registro | Instalação |
| --- | --- | --- |
| agent-eval-planner | [RubyGems](https://rubygems.org/gems/agent_eval_planner) | `gem install agent_eval_planner` |
| agent-eval-planner (Python) | [PyPI](https://pypi.org/project/agent-eval-planner/) | `pip install agent-eval-planner` |
| security-pentest-planner | [RubyGems](https://rubygems.org/gems/security_pentest_planner) | `gem install security_pentest_planner` |
| security-pentest-planner (Python) | [PyPI](https://pypi.org/project/security-pentest-planner/) | `pip install security-pentest-planner` |
| routes_api_spec_generator | [RubyGems](https://rubygems.org/gems/routes_api_spec_generator) | `gem install routes_api_spec_generator` |
| [secscan (Ruby)](https://github.com/saulofilho/secscan-ruby) | [RubyGems](https://rubygems.org/gems/secscan) | `gem install secscan` |
| [secscan (Python)](https://github.com/saulofilho/secscan-python) | [PyPI](https://pypi.org/project/secscan-sast/) | `pip install secscan-sast` |

No site, cada um deles mostra um selo **PyPI** ou **RubyGems** ao lado do projeto, como o selo **✓ Firmware Hub** dos firmwares aceitos.

## Textos

Os textos são escritos em português e cada um tem tradução para o inglês (acrescente `&lang=en` ao endereço).

- [O Paradoxo do Progresso: por que a evolução tecnológica nos deixou mais fáceis de hackear](https://saulofilho.github.io/portfolio/post.html?p=o-paradoxo-do-progresso) (10 dez. 2026), também no [Medium](https://medium.com/totvsdevelopers/o-paradoxo-do-progresso-por-que-a-evolu%C3%A7%C3%A3o-tecnol%C3%B3gica-nos-deixou-mais-f%C3%A1ceis-de-hackear-faf02ad4109c)
- [A sua Inteligência Artificial é inteligente?](https://saulofilho.github.io/portfolio/post.html?p=a-sua-inteligencia-artificial-e-inteligente) (31 ago. 2026), também no [Medium](https://medium.com/totvsdevelopers/a-sua-intelig%C3%AAncia-artificial-%C3%A9-inteligente-235709afd1ea)
- [Transformando ruído do time em música para os ouvidos com o Docker](https://saulofilho.github.io/portfolio/post.html?p=transformando-ruido-do-time-em-musica-com-docker) (14 ago. 2026), também no [Medium](https://medium.com/totvsdevelopers/transformando-ru%C3%ADdo-do-time-em-m%C3%BAsica-para-os-ouvidos-com-o-docker-42af7206833a)
- [Usando a inteligência artificial para atacar a própria API](https://saulofilho.github.io/portfolio/post.html?p=usando-ia-para-atacar-a-propria-api) (3 ago. 2026), também no [Medium](https://medium.com/totvsdevelopers/usando-a-intelig%C3%AAncia-artificial-para-atacar-a-pr%C3%B3pria-api-acc7c343eb69)

Todos os textos: https://saulofilho.github.io/portfolio/blog.html

### Talks

- [Evaluating agent guardrails](https://www.linkedin.com/feed/update/urn:li:activity:7515769221109358592/): como testar os limites de um agente de IA antes que ele chegue ao usuário, com o agent-eval-planner e três smoke tests de escopo, injeção e papel (TOTVS, out. 2026).
- [From pentest to AI skill](https://www.linkedin.com/feed/update/urn:li:activity:7501618206013370370/): como um plano de estudos de cibersegurança virou uma skill de IA interna e reutilizável para planejar pentests, e onde a IA não pode substituir o AppSec. Com Rachel Bullmann (TOTVS, set. 2026).

## Contato

- [LinkedIn](https://www.linkedin.com/in/saulofilho/)
- [GitHub](https://github.com/saulofilho)
- [CV (PDF)](https://saulofilho.github.io/portfolio/cv/cv_saulo_filho_en.pdf)
- [押忍](https://saulofilho.github.io/portfolio/osu.html)

## Cores

O botão **Colors**, no topo, abre um painel para escolher a cor do fundo e do texto, e também as fontes:

- 11 estilos, adaptados do seletor de temas do [ACID ENGINEER](https://saulofilho.github.io/acid-engineer/), cada um com um par de cores e as suas fontes: Neon, C64, Win 95, Matrix, DOS, Cyberpunk, Phosphor (do GL!TCH), Noir (do COLD CASE), EGA (do Filtro EGA Dither), Proof (do Spectral Relief) e Caipora;
- 8 combinações prontas, que trocam só as cores e mantêm as fontes do estilo escolhido (Paper, Lime, Cobalt, Bubblegum, Tomato, Mint, Grape, Butter);
- cores livres, pelo seletor ou digitando o hex;
- **Surprise me**, que sorteia um par com contraste de pelo menos 7:1;
- **Reset**, que volta para o branco e preto, com Inter Tight e JetBrains Mono.

O painel mostra o contraste do par escolhido. A escolha fica salva no navegador (`localStorage`, chave `colors`) e é aplicada pelo `theme.js`, no `<head>`, antes da página aparecer, sem piscar. As fontes de um estilo só são baixadas do Google Fonts quando ele é usado (ou quando o painel abre, para mostrar as amostras), e `font-size-adjust` iguala a altura de x de todas, para que as fontes pixeladas fiquem legíveis no mesmo tamanho. As outras cores do site (texto secundário, linhas, fundos de código) são derivadas dessas duas com `color-mix`.

## Blog

Os posts ficam em `posts/`, um arquivo `.md` por post. Para publicar, crie o arquivo e dê push na `main`; não há lista para atualizar.

```markdown
---
title: Título do post
date: 2026-11-17
description: Uma ou duas frases que aparecem na lista e abaixo do título.
tags: [security, ai]
lang: pt-BR
---

Texto em Markdown. Cada `##` vira um item do índice do post.
```

- O nome do arquivo vira o endereço: `posts/meu-post.md` abre em `post.html?p=meu-post`.
- Sem `title`, o primeiro `# Título` do texto é usado. Sem `date`, vale um prefixo `AAAA-MM-DD-` no nome do arquivo.
- `lang` marca o idioma do post (o site é em inglês), o que ajuda leitores de tela e tradutores.
- `draft: true` esconde o post. Arquivos que começam com `_` também ficam de fora (veja `posts/_template.md`).
- Imagens podem ficar em `posts/` e ser referenciadas pelo caminho relativo.
- Para quebrar a linha sem abrir um novo parágrafo, termine a linha com `\`.
- Blocos de código ganham o nome da linguagem e um botão **Copy**. Títulos `##` e `###` ganham um link `#`.
- O tempo de leitura é calculado a 220 palavras por minuto.

Para vídeos do YouTube, use uma capa clicável em vez de iframe:

```html
<a class="video" href="https://www.youtube.com/watch?v=ID"><img src="https://i.ytimg.com/vi/ID/hqdefault.jpg" alt="Descrição do vídeo"><span class="play">▶ Ver no YouTube</span></a>
```

Para Shorts (vertical), use `class="video short"`.

No GitHub Pages, a lista de posts vem da API do GitHub (`/repos/saulofilho/portfolio/contents/posts`). Localmente, vem da listagem de diretório do servidor. Se as duas falharem, o site tenta `posts/index.json` (`["arquivo.md", ...]`). A lista fica em cache por 5 minutos na sessão do navegador, então um post novo aparece no máximo 5 minutos depois do push. A última lista boa também fica no `localStorage`, para quando o limite da API do GitHub (60 pedidos por hora por visitante) negar.

### Tradução (PT / EN)

Os posts são escritos em português, e a tradução em inglês fica em `posts/en/`, com o mesmo nome de arquivo (`posts/en/meu-post.md`, com `lang: en` no front matter). Quando existe tradução, aparecem botões **PT / EN** na home, no blog e no próprio post; no post em inglês aparece o aviso "Translated from Portuguese".

- A escolha vem de `?lang=pt` ou `?lang=en` no endereço; depois, do que o visitante escolheu antes (guardado no navegador); por fim, do idioma do navegador: quem usa o navegador em português lê o original, os demais leem a tradução.
- Post sem arquivo em `posts/en/` aparece sempre no original, sem botões.
- A tradução não entra na lista de posts: a pasta `posts/en/` é lida só a partir do post original.

## Compartilhamento

Todas as páginas têm favicon, ícones para iOS e Android e as tags Open Graph e Twitter. Ao compartilhar um link, aparece `assets/og.png` (1200×630).

Os posts são montados no navegador, e as redes sociais não executam JavaScript. Por isso, um link de post mostra a imagem e a descrição gerais do blog, não as do post.

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Home: About, Work, Writing e contato |
| `blog.html` | Todos os posts, agrupados por ano |
| `post.html` | Página de um post |
| `osu.html`, `osu.css`, `osu.js` | 押忍: o terminal que mostra os dados do visitante e termina no desenho em ASCII. Página independente, não usa `styles.css` nem `main.js` |
| `blog.js` | Lê os `.md` de `posts/`, interpreta o front matter e renderiza com [marked](https://marked.js.org) |
| `theme.js` | Estilos (cores e fontes) e aplicação da escolha salva antes da página aparecer |
| `main.js` | Menu mobile, painel de cores e índice lateral |
| `styles.css` | Estilos do site: Inter Tight e JetBrains Mono, cores derivadas de `--bg` e `--fg` |
| `sw.js` | Remove o service worker e o cache deixados pelo portfólio antigo |
| `assets/` | Ícones (favicon, iOS, Android) e `og.png` |
| `cv/` | O CV em PDF e o HTML que gera o PDF (`cv_saulo_filho_en.html`) |
| `posts/` | Os posts do blog (traduções em `posts/en/`) |
| `.nojekyll` | Impede o Jekyll de converter os `.md` em HTML |

HTML, CSS e JavaScript puros, sem build.

## Rodar localmente

```bash
python3 -m http.server 4321
```

Depois abra http://localhost:4321.

## Publicação

GitHub Pages, a partir da raiz do branch `main`. Cada push na `main` atualiza o site em cerca de um minuto.

## Histórico

O portfólio anterior, feito em Gatsby, continua no histórico do Git (commit `38efa42`).

## Licença

MIT.
