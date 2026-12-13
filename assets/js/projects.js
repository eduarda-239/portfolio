// Dados editoriais: preencha apenas URLs públicas/autorizadas e capturas anonimizadas.
const projects = [
 {id:'servenet',number:'01',name:'Servenet',type:'mobile',origin:'professional',label:'Android · Projeto profissional',status:'Manutenção',description:'Aplicação Android para necessidades dos serviços da UPS Quality.',problem:'Necessidade de apoiar os serviços da empresa por meio de uma aplicação mobile.',solution:'Manutenção e evolução da aplicação Android existente.',role:'Participo da manutenção, correção de falhas, validações, testes e publicação de atualizações na Google Play Store.',features:['Correção de falhas','Ajustes de validação','Testes de funcionalidades','Publicação e atualização na Google Play'],tech:['Java','Kotlin','XML','Android Studio','Firebase'],images: [
  {
    src: 'assets/projects/servenet/servenet-img.png',
    alt: 'Página do ServeNet na Google Play'
  }
],links:[]},
 {id:'gestaoclick',number:'02',name:'Monitoramento de ordens de serviço',type:'web',origin:'professional',label:'Web · Projeto profissional',status:'Em uso',description:'Painel integrado ao GestãoClick para acompanhar ordens de serviço com atualização automática.',problem:'Consultas manuais repetitivas ao sistema original dificultavam o acompanhamento operacional.',solution:'Painel dedicado que centraliza os registros relevantes e atualiza os dados a cada 10 minutos.',role:'Desenvolvimento, integração da API, manutenção, testes e publicação da aplicação web.',features:['Consumo de API REST','Atualização a cada 10 minutos','Filtros por situação','Ordenação cronológica','Monitoramento de orçamentos e materiais recebidos','Acompanhamento de sucata com acesso restrito'],tech:['HTML','CSS','JavaScript','REST','JSON','Netlify Functions','Netlify'],images: [
  {
    src: 'assets/projects/gestaoclick/gestao-click.png',
    alt: 'Painel de monitoramento de ordens de serviço com dados anonimizados'
  }
],links:[]},
 {id:'consulta-os',number:'03',name:'Consulta de ordens de serviço',type:'web',origin:'professional',label:'Web · Projeto profissional',status:'Detalhes a complementar',description:'Sistema web voltado à pesquisa e consulta de atendimentos e serviços da UPS Quality.',problem:'Necessidade de localizar informações sobre ordens de serviço.',solution:'Interface web dedicada à pesquisa e visualização de ordens.',role:'Participação no desenvolvimento e manutenção do sistema.',features:[],tech:[],images: [
  {
    src: 'assets/projects/consulta-os/consulta-os.png',
    alt: 'Tela do sistema de consulta de ordens de serviço'
  }
],links:[]},
 {id:'painel-n2',number:'04',name:'Painel de atendimentos N2',type:'web',origin:'personal',label:'Web · Projeto pessoal',status:'Publicado',description:'Da planilha ao software: controle pessoal de atendimentos técnicos, com histórico e exportação.',problem:'O registro manual em planilhas tornava o controle e a consulta de atendimentos menos práticos.',solution:'Aplicação web responsiva com armazenamento e gerenciamento de registros.',role:'Desenvolvimento da aplicação, integração com Firebase e publicação.',features:['Autenticação','Cadastro, edição e exclusão de atendimentos (CRUD)','Persistência e histórico','Filtros de pesquisa','Exportação Excel','Interface responsiva'],tech:['HTML5','CSS3','JavaScript','Vite','Firebase Authentication','Cloud Firestore','ExcelJS'],images: [
  {
    src: 'assets/projects/painel-n2/painel-de-atendimento.png',
    alt: 'Tela de login do Painel de Atendimentos N2'
  }
],links:[{label:'Código no GitHub',url:'https://github.com/eduarda-239/painel-atendimentos-n2'},{label:'Aplicação',url:'https://painelatendimenton2.netlify.app/'}]},
 {id:'patinhas',number:'05',name:'Patinhas da Ana',type:'web',origin:'personal',label:'Web · Projeto pessoal',status:'Em desenvolvimento',description:'Sistema para apoiar a gestão de serviços de cuidado de animais de estimação.',problem:'Organizar dados de pets e solicitações de serviços.',solution:'Aplicação web com gerenciamento de registros e agendamentos.',role:'Desenvolvimento e evolução da aplicação.',features:[],planned:['Cadastro, listagem, pesquisa e remoção de pets','Agendamento de serviços','Integração com WhatsApp','Persistência de dados'],tech:['React','TypeScript','Cloudflare Workers','Cloudflare D1','Drizzle ORM'],images: [
  {
    src: 'assets/projects/patinhas/patinhas-da-ana.png',
    alt: 'Tela inicial do Patinhas da Ana'
  }
],links:[]},
 {id:'chamadolab',number:'06',name:'ChamadoLab',type:'web',origin:'personal',label:'Full Stack · Projeto de estudo',status:'Em desenvolvimento',description:'Sistema de gestão de chamados criado para consolidar fundamentos e autonomia técnica.',problem:'Aprender a estruturar uma aplicação full stack a partir de requisitos reais.',solution:'Construção incremental de um sistema com regras de negócio, API e banco relacional.',role:'Levantamento de requisitos, documentação e implementação incremental com aprendizagem ativa.',features:['Estrutura inicial do formulário de abertura','Documentação inicial e versionamento'],planned:['Abertura e gerenciamento de chamados','Alteração de status e filtros','API REST','Banco relacional','Validações e regras de negócio','Autenticação','Testes'],tech:['HTML','CSS','JavaScript','Node.js','Express','PostgreSQL'],stackPlanned:true,images:[],links:[{label:'Código no GitHub',url:'https://github.com/eduarda-239/chamado-lab'}]}
];
const profile = { resume: null }; // Ex.: 'assets/documents/curriculo.pdf' somente após adicionar o arquivo.
const certificates = [{name:'ISO/IEC 27001 Information Security Associate',issuer:'SkillFront',image:null,url:null},{name:'ISO 9001',issuer:'SkillFront',image:null,url:null}];
