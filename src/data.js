// ============================================================
// CONTEÚDO DINÂMICO — Academia Sport Life (pronto para CMS)
// Dados verificados da empresa. Placeholders pendentes estão
// marcados com // CONFIRMAR COM CLIENTE
// ============================================================

export const EMPRESA = {
  nome: 'Academia Sport Life',
  instagram: '@academiasportlifeof',
  instagramUrl: 'https://www.instagram.com/academiasportlifeof',
  endereco: 'Rua Rio Paraná, 201, Jardim Santo Amaro, Cambé, PR',
  cep: '86185-300',
  telefone: '(43) 3251-1500',
  whatsapp: '(43) 98800-2315',
  whatsappNumero: '5543988002315',
}

export const wa = (mensagem) =>
  `https://wa.me/${EMPRESA.whatsappNumero}?text=${encodeURIComponent(mensagem)}`

export const WA_LINKS = {
  experimental: wa('Olá! Quero agendar minha aula experimental na Sport Life.'),
  avaliacao: wa('Olá! Quero agendar minha avaliação física na Sport Life.'),
  planos: wa('Olá! Quero saber os valores dos planos da Sport Life.'),
  modalidade: (nome) =>
    wa(`Olá! Quero experimentar uma aula de ${nome} na Sport Life.`),
}

// Grade de funcionamento (horário de Brasília)
// CONFIRMAR COM CLIENTE: horário de sábado (fontes públicas indicam manhã)
export const HORARIOS = [
  { dias: 'Segunda a sexta', abre: '05h', fecha: '22h' },
  { dias: 'Sábado', abre: '08h', fecha: '12h', confirmar: true },
  { dias: 'Domingo', abre: null, fecha: null },
]

// dia: 0=domingo ... 6=sábado — usado pelo cálculo "aberto agora"
export const GRADE_FUNCIONAMENTO = {
  1: [5, 22], 2: [5, 22], 3: [5, 22], 4: [5, 22], 5: [5, 22],
  6: [8, 12], // CONFIRMAR COM CLIENTE
  0: null,
}

export const MODALIDADES = [
  {
    nome: 'Musculação',
    categoria: 'FORÇA & HIPERTROFIA',
    descricao:
      'Treino de força com ficha montada a partir da sua avaliação física, progressão acompanhada e professores presentes no salão o dia todo.',
    paraQuem: 'Para quem busca ganho de massa, emagrecimento ou condicionamento com método.',
    horarios: 'Livre, das 05h às 22h',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: substituir por foto real
  },
  {
    nome: 'Treinamento Funcional',
    categoria: 'CONDICIONAMENTO',
    descricao:
      'Circuitos de movimento natural — agachar, puxar, empurrar, saltar — em turmas pequenas com correção próxima do professor.',
    paraQuem: 'Para quem quer condicionamento geral, mobilidade e treino que nunca repete.',
    horarios: 'Turmas manhã e noite', // CONFIRMAR COM CLIENTE: grade exata
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: substituir por foto real
  },
  {
    nome: 'Jump',
    categoria: 'CARDIO COLETIVO',
    descricao:
      'Aula coreografada no mini trampolim: alto gasto calórico, baixo impacto nas articulações e a energia contagiante do estúdio.',
    paraQuem: 'Para quem quer suar com música alta e proteger joelhos e coluna.',
    horarios: 'Turmas à noite', // CONFIRMAR COM CLIENTE: grade exata
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: substituir por foto real
  },
  {
    nome: 'Zumba',
    categoria: 'DANÇA & ENERGIA',
    descricao:
      'Dança fitness com ritmos latinos e brasileiros. A aula mais animada da casa — treino disfarçado de festa.',
    paraQuem: 'Para quem odeia esteira e ama dançar. Nenhuma experiência necessária.',
    horarios: 'Turmas à noite', // CONFIRMAR COM CLIENTE: grade exata
    img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: substituir por foto real
  },
  {
    nome: 'Ergometria',
    categoria: 'CARDIO',
    descricao:
      'Esteiras, bikes e elípticos para aquecimento, treino aeróbico contínuo ou intervalado, integrados à sua ficha.',
    paraQuem: 'Para quem precisa de base aeróbica, saúde cardiovascular e recuperação ativa.',
    horarios: 'Livre, das 05h às 22h',
    img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: substituir por foto real
  },
  {
    nome: 'Avaliação Física',
    categoria: 'PONTO DE PARTIDA',
    descricao:
      'Dobras cutâneas, perímetros, anamnese e definição de objetivo. Todo aluno começa aqui — e reavalia a cada ciclo.',
    paraQuem: 'Para todo aluno novo e para quem quer medir a evolução de verdade.',
    horarios: 'Agendada com a equipe',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: substituir por foto real
  },
]

export const ESTRUTURA = [
  {
    legenda: 'SALA DE MUSCULAÇÃO',
    descricao: 'Equipamentos de força e máquinas para todos os grupos musculares.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: foto real da academia
  },
  {
    legenda: 'ÁREA FUNCIONAL',
    descricao: 'Espaço livre com acessórios para circuitos e treino de movimento.',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: foto real da academia
  },
  {
    legenda: 'ESTÚDIO DE AULAS',
    descricao: 'Salão das coletivas: jump, zumba e a energia das turmas da noite.',
    img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1600&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: foto real da academia
  },
  {
    legenda: 'ERGOMETRIA',
    descricao: 'Esteiras e bikes com vista para o salão, para o cardio não ser solitário.',
    img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1600&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: foto real da academia
  },
  {
    legenda: 'RECEPÇÃO',
    descricao: 'Chegou, foi recebido pelo nome. Atendimento de academia de bairro.',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: foto real da academia
  },
]

export const EQUIPE = {
  fundadora: {
    nome: 'Fernanda Rios',
    funcao: 'FUNDADORA & PERSONAL TRAINER',
    especialidade: 'Pós-graduanda em Nutrição Esportiva',
    citacao:
      'Aqui ninguém é um número de matrícula. Eu conheço cada aluno pelo nome e acompanho cada evolução de perto.', // CONFIRMAR COM CLIENTE: coletar a frase real da Fernanda
    img: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=1000&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: retrato real da Fernanda
  },
  professores: [
    // CONFIRMAR COM CLIENTE: nomes, funções e fotos dos demais professores
    { nome: 'Professor(a)', funcao: 'MUSCULAÇÃO', especialidade: 'A confirmar' },
    { nome: 'Professor(a)', funcao: 'FUNCIONAL', especialidade: 'A confirmar' },
    { nome: 'Professor(a)', funcao: 'COLETIVAS', especialidade: 'A confirmar' },
  ],
}

export const PLANOS = [
  {
    nome: 'Mensal',
    preco: 'R$ consultar', // CONFIRMAR COM CLIENTE: valor real
    destaque: false,
    beneficios: ['Todas as modalidades', 'Avaliação física inclusa', 'Sem fidelidade'],
  },
  {
    nome: 'Trimestral',
    preco: 'R$ consultar', // CONFIRMAR COM CLIENTE: valor real
    destaque: true,
    selo: 'MELHOR CUSTO POR MÊS',
    beneficios: ['Todas as modalidades', 'Avaliação física a cada ciclo', 'Desconto sobre o mensal'],
  },
  {
    nome: 'Anual',
    preco: 'R$ consultar', // CONFIRMAR COM CLIENTE: valor real
    destaque: false,
    beneficios: ['Todas as modalidades', 'Reavaliações inclusas', 'Maior desconto do ano'],
  },
]

export const DEPOIMENTOS = [
  // CONFIRMAR COM CLIENTE: coletar depoimentos reais do Google e do Instagram
  {
    texto: 'Comecei sem nunca ter pisado numa academia. A avaliação e o acompanhamento fizeram toda a diferença.',
    nome: 'Aluna Sport Life',
    meta: '34 ANOS · 1 ANO DE CASA · MUSCULAÇÃO',
    nota: 1.0,
  },
  {
    texto: 'A aula de zumba das 19h é o melhor momento do meu dia. Energia que não existe em academia grande.',
    nome: 'Aluna Sport Life',
    meta: '28 ANOS · 8 MESES DE CASA · ZUMBA',
    nota: 1.0,
  },
  {
    texto: 'Treino às 5h da manhã antes do trabalho. Academia aberta de verdade nesse horário é raridade.',
    nome: 'Aluno Sport Life',
    meta: '41 ANOS · 2 ANOS DE CASA · MUSCULAÇÃO',
    nota: 0.95,
  },
  {
    texto: 'Uso pelo Wellhub da empresa e fui recebido como aluno da casa desde o primeiro dia.',
    nome: 'Aluno Sport Life',
    meta: '30 ANOS · 6 MESES DE CASA · FUNCIONAL',
    nota: 1.0,
  },
]

// CONFIRMAR COM CLIENTE: números reais (alunos ativos, aulas/semana, anos)
export const CONTADORES = [
  { valor: 500, sufixo: '+', rotulo: 'ALUNOS ATIVOS' },
  { valor: 30, sufixo: '+', rotulo: 'AULAS POR SEMANA' },
  { valor: 17, sufixo: 'H', rotulo: 'DE PORTA ABERTA POR DIA' },
]

export const TICKER_ITENS = [
  'MUSCULAÇÃO', 'FUNCIONAL', 'JUMP', 'ZUMBA', 'ERGOMETRIA', 'AVALIAÇÃO FÍSICA', 'WELLHUB',
]

export const NAV_LINKS = [
  { label: 'MODALIDADES', href: '#modalidades' },
  { label: 'ESTRUTURA', href: '#estrutura' },
  { label: 'PLANOS', href: '#planos' },
  { label: 'EQUIPE', href: '#equipe' },
  { label: 'HORÁRIOS', href: '#horarios' },
  { label: 'CONTATO', href: '#contato' },
]
