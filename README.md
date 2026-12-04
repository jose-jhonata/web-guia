# Web Guia

Site educativo que ensina, em linguagem simples, a reconhecer golpes digitais e a usar a internet com mais segurança. Feito para a comunidade em geral, inclusive para quem usa pouco o celular ou o computador.

Projeto da **Atividade Extensionista II**, do curso de Análise e Desenvolvimento de Sistemas (Uninter), alinhado ao **ODS 16 – Paz, justiça e instituições eficazes**.

- **Autor:** José Jhonata dos Santos
- **Site publicado:** https://jose-jhonata.github.io/web-guia/

## Conteúdo

O site tem uma página inicial e cinco lições curtas:

1. Golpes no WhatsApp (número novo / falso parente)
2. Mensagens e links falsos (phishing)
3. Pix e boletos
4. Vaquinhas falsas
5. Caí num golpe, e agora?

Cada lição explica o que é o golpe, como acontece, os sinais de alerta e como se proteger, e termina com as fontes consultadas (referências no padrão ABNT).

## Tecnologias

HTML, CSS e JavaScript puros, sem frameworks. Publicado no GitHub Pages.

O JavaScript (`script.js`) cuida do **modo noturno**: a pessoa escolhe entre o tema claro e o escuro, e o site lembra a escolha no próprio navegador. Na primeira visita, ele segue o tema do aparelho.

## Acessibilidade

- Link "Pular para o conteúdo" e menu de navegação identificado
- Ordem correta de títulos (h1, h2, h3)
- Texto grande, bom contraste de cores e foco visível para navegação pelo teclado
- Descrição (`alt`) em todas as imagens
- Layout que se adapta ao celular
- Modo noturno, com botão acessível pelo teclado e por leitor de tela

## Como rodar no seu computador

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` no navegador (ou use a extensão Live Server do VS Code).

## Estrutura

```
index.html
golpe-whatsapp.html
phishing.html
pix-boleto.html
vaquinhas-falsas.html
caiu-no-golpe.html
style.css
script.js
imagens/
```

## Créditos das imagens

Fotos de bancos de imagens gratuitos, com autoria indicada na seção "Créditos das imagens" da página inicial do site (Unsplash e Pexels).

## Avaliação

O site tem um formulário de avaliação (Google Forms), usado para coletar a opinião de quem leu as lições e melhorar o conteúdo.

## Privacidade

O site não usa cookies de rastreamento nem coleta dados automaticamente. O navegador guarda apenas a escolha do tema (claro ou escuro). O formulário de avaliação pede o nome da pessoa, usado somente para este trabalho acadêmico e para melhorar o site.

## Direitos

© 2026 José Jhonata dos Santos. Todos os direitos reservados. As fotos pertencem aos seus autores, indicados na seção de créditos do site.
