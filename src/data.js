// ============================================================
// CONTEÚDO DINÂMICO — Academia Sport Life (pronto para CMS)
// Dados verificados da empresa. Placeholders pendentes estão
// marcados com // CONFIRMAR COM CLIENTE
// ============================================================

export const EMPRESA = {
  nome: 'Academia Sport Life',
  instagram: '@academiasportlifeof',
  instagramUrl: 'https://www.instagram.com/academiasportlifeof',
  endereco: 'R. Rio Paraná, 338 - Piso superior, Jardim Santo Amaro, Cambé - PR',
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
    wa(`Olá! Quero experimentar um treino de ${nome} na Sport Life.`),
  plano: (nome) =>
    wa(`Olá! Tenho interesse no plano ${nome} da Sport Life.`),
}

// Grade de funcionamento (horário de Brasília) — conforme arte oficial
export const HORARIOS = [
  { dias: 'Segunda a quinta', abre: '05h', fecha: '23h' },
  { dias: 'Sexta', abre: '05h', fecha: '22h' },
  { dias: 'Sábado', abre: '08h', fecha: '13h30' },
  { dias: 'Domingo', abre: '09h', fecha: '12h' },
  { dias: 'Feriado', abre: '08h', fecha: '13h30' },
]

// Diferenciais de estrutura (arte oficial de horário)
export const DIFERENCIAIS = [
  'Academia climatizada',
  'Banheiros com duchas',
  'Aberta todos os dias',
]

// dia: 0=domingo ... 6=sábado — usado pelo cálculo "aberto agora"
export const GRADE_FUNCIONAMENTO = {
  1: [5, 23], 2: [5, 23], 3: [5, 23], 4: [5, 23],
  5: [5, 22],
  6: [8, 13.5],
  0: [9, 12],
}

export const MODALIDADES = [
  {
    nome: 'Musculação',
    categoria: 'FORÇA & HIPERTROFIA',
    descricao:
      'Treino de força com ficha montada a partir da sua avaliação física, progressão acompanhada e professores presentes no salão o dia todo.',
    paraQuem: 'Para quem busca ganho de massa, emagrecimento ou condicionamento com método.',
    horarios: 'Livre, das 05h às 23h',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop', // CONFIRMAR COM CLIENTE: substituir por foto real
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
    legenda: 'ÁREA DE PESO LIVRE',
    descricao: 'Halteres, anilhas e bancos para o treino de força completo.',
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
    { nome: 'Professor(a)', funcao: 'AVALIAÇÃO FÍSICA', especialidade: 'A confirmar' },
    { nome: 'Professor(a)', funcao: 'ATENDIMENTO', especialidade: 'A confirmar' },
  ],
}

// Valores conforme arte oficial de planos (preço por mês)
export const PLANOS = [
  { nome: 'Mensal', preco: 'R$ 115', total: 'Sem fidelidade', destaque: false },
  { nome: 'Trimestral', preco: 'R$ 100', total: 'R$ 300 · 3 meses', destaque: false },
  { nome: 'Quadrimestral', preco: 'R$ 90', total: 'R$ 360 · 4 meses', destaque: false },
  { nome: 'Semestral', preco: 'R$ 80', total: 'R$ 480 · 6 meses', destaque: false },
  { nome: 'Anual', preco: 'R$ 65', total: 'R$ 780 · 12 meses', destaque: true, selo: 'MELHOR PREÇO/MÊS' },
]

export const PLANOS_BENEFICIOS = [
  'Acesso livre à musculação',
  'Avaliação física inclusa',
  'Reavaliação a cada ciclo',
]

export const PLANOS_PAGAMENTO = 'Cartão à vista ou parcelado com taxa da máquina.'

export const DEPOIMENTOS = [
  // CONFIRMAR COM CLIENTE: coletar depoimentos reais do Google e do Instagram
  {
    texto: 'Comecei sem nunca ter pisado numa academia. A avaliação e o acompanhamento fizeram toda a diferença.',
    nome: 'Aluna Sport Life',
    meta: '34 ANOS · 1 ANO DE CASA · MUSCULAÇÃO',
    nota: 1.0,
  },
  {
    texto: 'Faço musculação aqui e a ficha é montada pra mim. O professor corrige cada execução — resultado de verdade.',
    nome: 'Aluna Sport Life',
    meta: '28 ANOS · 8 MESES DE CASA · MUSCULAÇÃO',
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
    meta: '30 ANOS · 6 MESES DE CASA · MUSCULAÇÃO',
    nota: 1.0,
  },
]

// CONFIRMAR COM CLIENTE: números reais (alunos ativos)
export const CONTADORES = [
  { valor: 500, sufixo: '+', rotulo: 'ALUNOS ATIVOS' },
  { valor: 18, sufixo: 'H', rotulo: 'DE PORTA ABERTA POR DIA' },
  { valor: 7, sufixo: '', rotulo: 'DIAS POR SEMANA' },
]

export const TICKER_ITENS = [
  'MUSCULAÇÃO', 'AVALIAÇÃO FÍSICA', 'FICHA PERSONALIZADA', 'ACOMPANHAMENTO', 'WELLHUB',
]

export const NAV_LINKS = [
  { label: 'MODALIDADES', href: '#modalidades' },
  { label: 'ESTRUTURA', href: '#estrutura' },
  { label: 'PLANOS', href: '#planos' },
  { label: 'EQUIPE', href: '#equipe' },
  { label: 'HORÁRIOS', href: '#horarios' },
  { label: 'CONTATO', href: '#contato' },
]
