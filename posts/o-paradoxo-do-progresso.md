---
title: "O Paradoxo do Progresso: por que a evolução tecnológica nos deixou mais fáceis de hackear"
date: 2026-12-10
description: Seu smartphone é sofisticado demais para ser seguro, e é exatamente por isso que celulares antigos voltaram ao radar.
tags: [security, hacking, attack-surface]
lang: pt-BR
---

![Homem das cavernas olhando um smartphone, junto a uma fogueira, numa caverna com pinturas rupestres](https://miro.medium.com/v2/resize:fit:1400/1*gQdamW0L1wYrrMa4fHuuOg.jpeg)

A evolução tecnológica é inevitável. Gadgets com muito mais funções, cada vez mais surpreendentes, fomentados por IA, estão brotando como erva daninha.

O clipe do Pearl Jam já zombava dessa fé cega no progresso lá em 1998, nos bons tempos da MTV.

<a class="video" href="https://www.youtube.com/watch?v=aDaOgu2CQtI"><img src="https://i.ytimg.com/vi/aDaOgu2CQtI/hqdefault.jpg" alt="Vídeo no YouTube: clipe de Do the Evolution, do Pearl Jam"><span class="play">▶ Ver no YouTube</span></a>

> “I’m ahead, I’m a man…”

Mas, para todo o bônus, existe um ônus.

Como seres pensantes e *ahead*, devemos desmistificar a crença cega de que cada passo tecnológico nos torna automaticamente mais inteligentes ou seguros. Pelo contrário, infelizmente.

Grande parte dos ataques cibernéticos modernos depende diretamente da infraestrutura atual: payloads que exigem banda larga contínua para extrair dados para a nuvem, scripts complexos rodando no navegador ou injeção de código em aplicativos populares de mensagem do dia a dia.

É uma aritmética clara, e cruel: mais inovação sempre significa mais falhas. É o paradoxo da complexidade.

Contudo a segurança não é sobre ter as defesas mais modernas. Segurança é sobre diminuir a superfície de ataque e quebrar a economia do invasor.

A tecnologia antiga não é mais forte. Ela só é menos interessante de atacar.

Hoje em dia, existe a febre de colocar Wi-Fi e IA em tudo: escovas de dente com Bluetooth, geladeiras com câmera que avisam quando o leite acaba, anéis inteligentes, óculos com microfone sempre ligado e a safra de gadgets vestíveis de IA que prometem aposentar o celular, cada um deles exigindo sensores, aplicativos, conta na nuvem, atualizações infinitas, querendo saber a cor dos seus olhos, o seu CPF... Tema para outro artigo.

Voltando ao core, isso me fez lembrar, também, do caso do aquário do cassino (2017): em que invasores conseguiram roubar o banco de dados de grandes apostadores de um cassino na América do Norte não arrombando o cofre digital principal, mas invadindo o termômetro conectado à internet de um aquário no saguão. Nada ilustra melhor o preço de transformar tudo em smart.

É o prenúncio da “Lei de Hyppönen”, do Mikko Hyppönen:

> “Sempre que um aparelho é vendido como ‘smart’, ele é vulnerável.”

![Cena de Silicon Valley em que o personagem explica que menos código significa menos bugs](https://miro.medium.com/v2/resize:fit:1400/1*VC9A773HJE8PvdgX7pGV9A.png)

*Silicon Valley.*

## A Superfície de Ataque e o Princípio KISS

Engenheiros de software sabem que cada nova dependência, biblioteca de terceiros ou funcionalidade adicionada a um sistema expande exponencialmente a sua superfície de ataque.

Por essa régua, um smartphone moderno é um pesadelo de segurança: navegadores com motores de renderização gigantescos (como o WebKit), dezenas de antenas sempre ativas e parsers de mídia rodando em segundo plano: exatamente o tipo de brecha explorada pelo spyware zero-click Pegasus via SMS.

É aí que entra o celular básico. Ele é a aplicação literal do princípio KISS (*Keep It Simple, Stupid*) no hardware. Menos código rodando significa, matematicamente, menos bugs exploráveis. *Voilà*!

Parece doideira pensar em uma estratégia de segurança baseada em tornar o próprio dispositivo limitado e pouco atraente. Ainda assim, ela funciona, não como uma bala de prata contra espionagem avançada, mas como parte de uma rotina que combina poucos aplicativos, zero navegação arriscada e separação de funções.

![Dinossauro com penas sentado num tronco, no meio da floresta, mexendo num smartphone](https://miro.medium.com/v2/resize:fit:1400/1*eZ4YX-jkiSDmfGeUrIGZdg.jpeg)

## Um ambiente hostil para o malware moderno

Para entender por que isso acontece, vale separar duas categorias que costumam ser colocadas no mesmo balaio: os feature phones e os smartphones antigos.

Um feature phone, aquele celular básico de teclado físico, focado em ligações e SMS, sem sistema operacional de grandes empresas, atua como um verdadeiro ambiente hostil para o malware atual. A falta de memória, a ausência de APIs modernas e a conexão rudimentar inviabilizam tecnicamente a execução de spywares sofisticados desenhados para a era do 5G. Sem navegador moderno, redes sociais ou apps de banco, quase não existem portas de entrada para phishing ou exploits automatizados.

Já um smartphone antigo (aquele desejado e caro (!), da geração 6 ou 7) segue uma lógica diferente. Ele ainda tem um navegador complexo e uma pilha de rede moderna, mas tem uma base de usuários cada vez menor, o que reduz o interesse de campanhas em massa. Na prática, muitos executivos e figuras públicas usam esses aparelhos como um “celular de voz” dedicado, deixando bancos, e-mail e internet em outro dispositivo para segmentar o risco.

Mas essa estratégia tem limitações sérias, e ignorá-las cobra caro:

- **Fim das atualizações de segurança:** smartphones antigos que perderam suporte oficial deixam de receber correções. Vulnerabilidades descobertas depois disso permanecem abertas para ataques direcionados.
- **Espionagem tradicional continua funcionando:** um aparelho simples pode ser imune a um spyware moderno, mas segue vulnerável a grampos, interceptação de chamadas/SMS e IMSI catchers, especialmente se o alvo estiver na mira de Estados ou grupos altamente financiados.
- **Falsa sensação de segurança:** a proteção só se sustenta com uso estritamente restrito. Se o usuário começar a instalar app de mensagem, redes sociais, e-mail e aplicativos financeiros no aparelho antigo, a vantagem desaparece.

## Security by Antiquity: quebrando o modelo de negócios do atacante

A lógica por trás de tudo isso tem nome: *security by antiquity* (segurança pela antiguidade), também chamada de *security by obsolescence* (segurança por obsolescência). O conceito descreve a ideia de que tecnologias antigas ou fora de moda podem ser mais seguras contra ataques modernos não por serem tecnicamente superiores, mas porque quase ninguém se dá ao trabalho de atacá-las.

A expressão foi popularizada pelo pesquisador finlandês Mikko Hyppönen. Durante anos, ele continuou usando o cliente de e-mail Eudora, mesmo depois de descontinuado, e percebeu que aquilo o deixava fora da mira da maioria dos golpes e malwares.

O motivo não é místico; é puramente econômico. A maioria dos cibercriminosos opera como uma empresa em busca de retorno sobre investimento: quer o máximo de lucro com o mínimo de esforço. Criar e manter exploits para sistemas com bilhões de usuários (Windows, Android, iOS, navegadores atuais e grandes nuvens) escala muito bem. Gastar tempo desenvolvendo ferramentas para um sistema nichado ou obsoleto, não.

À primeira vista, isso parece contraintuitivo. Fomos treinados a associar “mais novo” a mais seguro (patches, criptografia atual) e “mais antigo” a mais vulnerável. O security by antiquity não nega essa regra: apenas aponta um efeito colateral do mercado do cibercrime.

Por isso, saber quando faz sentido usar essa lógica é decisivo:

- **Faz sentido** em ambientes isolados (offline ou com acesso muito restrito), em aparelhos dedicados a uma única tarefa ou em sistemas legados críticos nos quais o risco de migrar supera o risco de sofrer um ataque.
- **É contraproducente** quando o sistema antigo fica exposto à internet, precisa se integrar a serviços modernos (frequentemente forçando protocolos inseguros) ou guarda ativos valiosos o bastante para justificar um ataque direcionado a falhas antigas conhecidas.

É importante notar que security by antiquity não é *security by design* (segurança pensada desde a arquitetura) nem *defense in depth* (múltiplas camadas de proteção). Aqui, a proteção não é uma virtude intrínseca do sistema: é um reflexo do desinteresse de quem ataca.

![Dinossauro de crachá trabalhando num computador com gráficos, num escritório cheio de livros e fósseis](https://miro.medium.com/v2/resize:fit:1400/1*omoZ9MfUB3MKr4UwiJsr4Q.jpeg)

## Antiquity não é Obscurity. E o que Kerckhoffs tem a ver com isso?

Um erro comum é confundir security by antiquity com *security by obscurity* (segurança pela obscuridade).

Na obscuridade, a aposta é proteger um sistema escondendo como ele funciona ou onde ele está: usar uma URL administrativa “secreta” como `/dashboard-admin-123`, rodar um serviço em uma porta incomum, manter o código-fonte fechado achando que isso impede falhas ou criar um algoritmo de criptografia caseiro.

O problema é óbvio: a defesa evapora no segundo em que o segredo vaza, seja por engenharia reversa, varredura automatizada, análise de tráfego ou erro humano. A obscuridade até serve como camada complementar para reduzir o ruído de bots e atrasar o reconhecimento de um invasor, mas nunca como defesa principal.

Imagine duas portas para visualizar a diferença:

- **Antiquity:** uma porta velha em um galpão remoto que quase ninguém conhece ou tem interesse em visitar.
- **Obscurity:** uma porta moderna cujo endereço é mantido em segredo, mas equipada com uma fechadura fraca.

| Aspecto | Security by Antiquity | Security by Obscurity |
| --- | --- | --- |
| Base da proteção | Idade, isolamento ou baixa popularidade | Sigilo sobre o design, a localização ou o funcionamento |
| Exemplo típico | Celular básico offline usado só para voz | Painel administrativo escondido em URL não divulgada |
| Principal risco | Falhas antigas sem correção e falta de suporte | O segredo ser descoberto ou vazado |
| Valor real como defesa | Reduz exposição em massa, mas não substitui controles reais | Fraca como barreira principal; útil apenas como camada extra |

As duas ideias até podem se sobrepor quando um sistema legado é pouco conhecido. Mas usar um aparelho antigo não significa esconder como ele funciona, visto que seu código e suas falhas são públicos. Na segurança da informação, a sofisticação muitas vezes é inimiga da resiliência: a proteção de um sistema legado não vem da força de sua criptografia, mas de sua incompatibilidade crônica com as ferramentas modernas de ataque.

Essa rejeição ao “segredo como escudo” tem uma base clássica na criptografia: o Princípio de Kerckhoffs. No bom e velho português, ele diz o seguinte: o algoritmo pode ser público; a chave deve ser secreta.

Se um sistema só é seguro enquanto ninguém sabe como ele foi construído, ele é frágil. É por isso que padrões modernos como o AES, e as diretrizes publicadas pelo NIST, são totalmente abertos.

Tornar o algoritmo público permite que pesquisadores independentes no mundo inteiro o testem, auditem e corrijam falhas antes que criminosos as explorem.

E vale uma nuance importante: Kerckhoffs não significa sair expondo tudo. Senhas, chaves privadas, tokens e credenciais precisam ser guardados a sete chaves (e revogados ou rotacionados quando comprometidos). O segredo apenas muda de lugar: sai do projeto do sistema e vai para as credenciais certas. Em resumo, Kerckhoffs é incompatível com depender da obscuridade, mas não impede usá-la como um filtro extra.

## O que levamos desse paradoxo

Em *Secrets and Lies* (2000), o criptógrafo Bruce Schneier cravou uma frase que envelheceu melhor do que qualquer gadget:

> “Complexity is the worst enemy of security.”

Isso não significa que você precisa jogar seu smartphone de última geração no lixo e voltar a viver em 2003. A grande lição do paradoxo do progresso é mais pé no chão: em um mundo onde cada objeto ganha um chip, um app e uma IA, a melhor atualização de segurança muitas vezes é subtrair. Desinstalar o que não usa, separar o que é crítico do que é descartável, limitar permissões e desconfiar da promessa de que “mais conectado” significa “mais protegido”.

Porque, no fim das contas, aquilo que não existe no seu dispositivo não pode ser hackeado.

---

**Bibliografia**

1. ANDERSON, Ross. **Security Engineering**: A Guide to Building Dependable Distributed Systems. 3. ed. Indianapolis: John Wiley & Sons, 2020.
2. ANDERSON, Ross; MOORE, Tyler. The Economics of Information Security. **Science**, Washington, DC, v. 314, n. 5799, p. 610–613, out. 2006.
3. BEER, Ian; GROSS, Samuel. A deep dive into an NSO zero-click iMessage exploit: Remote Code Execution. **Google Project Zero**, 15 dez. 2021. Disponível em: <https://googleprojectzero.blogspot.com/2021/12/a-deep-dive-into-nso-zero-click.html>. Acesso em: 12 dez. 2026.
4. HYPPÖNEN, Mikko. **If It’s Smart, It’s Vulnerable**. Hoboken: John Wiley & Sons, 2022.
5. KERCKHOFFS, Auguste. La cryptographie militaire. **Journal des sciences militaires**, Paris, v. 9, p. 5–38, jan. 1883; p. 161–191, fev. 1883.
6. MANADHATA, Pratyusa K.; WING, Jeannette M. An Attack Surface Metric. **IEEE Transactions on Software Engineering**, v. 37, n. 3, p. 371–386, maio/jun. 2011.
7. MARCZAK, Bill et al. **FORCEDENTRY**: NSO Group iMessage Zero-Click Exploit Captured in the Wild. Toronto: The Citizen Lab, University of Toronto, 13 set. 2021. Disponível em: <https://citizenlab.ca/2021/09/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/>. Acesso em: 12 dez. 2026.
8. NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY (NIST). **FIPS PUB 197**: Advanced Encryption Standard (AES). Gaithersburg: U.S. Department of Commerce, 2001.
9. NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY (NIST). **Special Publication 800-123**: Guide to General Server Security. Gaithersburg: U.S. Department of Commerce, 2008.
10. SALTZER, Jerome H.; SCHROEDER, Michael D. The Protection of Information in Computer Systems. **Proceedings of the IEEE**, v. 63, n. 9, p. 1278–1308, set. 1975.
11. SCHNEIER, Bruce. **Secrets and Lies**: Digital Security in a Networked World. New York: John Wiley & Sons, 2000.
12. STALLINGS, William. **Criptografia e segurança de redes**: princípios e práticas. 6. ed. São Paulo: Pearson Education do Brasil, 2015.

*Publicado originalmente no [Medium, em TOTVS Developers](https://medium.com/totvsdevelopers/o-paradoxo-do-progresso-por-que-a-evolu%C3%A7%C3%A3o-tecnol%C3%B3gica-nos-deixou-mais-f%C3%A1ceis-de-hackear-faf02ad4109c).*
