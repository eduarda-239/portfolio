# Portfólio | Maria Eduarda Lira Melo

Portfólio profissional estático, em português, com foco em oportunidades júnior Full Stack e Back-end. HTML semântico, CSS modular e JavaScript sem módulos, sem dependências de produção ou build.

## Executar localmente

Na raiz, execute `python -m http.server 8000` e abra http://localhost:8000. Alternativamente, use Live Server no VS Code. Também é possível abrir index.html diretamente no navegador, sem servidor.

## Estrutura
- `index.html`: apresentação, experiência, formação, contato, SEO e estrutura semântica.
- `style.css`: ponto de entrada dos estilos.
- `assets/css/`: base, layout e vitrine.
- `menu.js`: navegação, filtros, modal, certificações e currículo.
- `assets/js/projects.js`: dados centralizados, incluindo status, escopo planejado, imagens e links.
- `assets/projects/<id>/`: capturas reais autorizadas por projeto.
- `assets/profile/`: foto reaproveitada e otimizada.
- `assets/documents/`: currículo futuro.
- `assets/certificates/`: imagens de certificados futuras.
- `images/`: recursos originais preservados, não carregados na nova interface.

## Atualizações
Edite `assets/js/projects.js`. Para adicionar uma captura, coloque um WebP/JPEG otimizado na pasta correspondente e inclua em `images` um objeto como `{src:'assets/projects/servenet/tela.webp',alt:'Descrição objetiva da tela'}`. Inclua apenas links públicos e autorizados em `links`, com `label` e `url`. Campos vazios não produzem botões. Para o currículo, adicione o PDF em assets/documents e ajuste profile.resume. Certificações aceitam image e url opcionais.

Patinhas da Ana: o escopo foi marcado como implementação a confirmar, pois o estado de cada função não foi verificado. ChamadoLab: formulário inicial e documentação separados da stack e funções planejadas.

Não publique dados reais de clientes, credenciais, tokens, código proprietário ou capturas internas. Valide a autorização de cada recurso.

## GitHub Pages
1. Revise as alterações e copie os arquivos para seu clone local, mantendo a pasta .git original.
2. Execute `git status`, `git add .`, `git commit -m "Reformula portfolio profissional"`.
3. Somente quando estiver pronta, execute `git push origin main`.
4. No GitHub, Settings > Pages > Deploy from a branch > main > / (root) > Save.
5. Confira https://eduarda-239.github.io/meu-portfolio/ e revise os metadados caso o endereço mude.

## Testes
Os comandos de verificação e resultados podem ser consultados no relatório de entrega. Nenhuma nota Lighthouse é presumida.

### Verificação local
Execute `npm test` (Node.js, sem instalar dependências). A auditoria de dados valida os seis projetos, filtros, campos obrigatórios, URLs e certificados. Para revisão visual, abra no Chrome/Edge, teste em 320, 375, 768, 1024 e 1440 px, navegue por teclado e execute Lighthouse pelo DevTools. Na sessão de implementação, Chromium não estava instalado integralmente e o download de recuperação retornou HTTP 403; testes interativos e Lighthouse ficaram pendentes.
