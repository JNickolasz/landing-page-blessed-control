const simulator = {
  aluno: [
    {
      tab: "Início",
      icon: "home",
      title: "Home do Atleta & Meta Semanal",
      badge: "ABA 01 • INÍCIO",
      description:
        "Veja sua próxima aula do dia, faça check-in ou agende sua vaga, acompanhe sua sequência de semanas batendo a meta, progresso rumo ao próximo grau e próximos eventos.",
      image: "media/screens/aluno-inicio.webp",
    },
    {
      tab: "Treinos",
      icon: "route",
      title: "Trilha de Técnicas (Em Breve)",
      badge: "ABA 02 • TREINOS (PRÓXIMA VERSÃO)",
      description:
        "Espaço reservado na barra do app para as futuras trilhas de técnicas por faixa (atualmente marcada como 'Em breve' no aplicativo). A imagem ilustra a prévia visual planejada.",
      image: "media/screens/aluno-treinos.webp",
    },
    {
      tab: "Check-in",
      icon: "qr_code_scanner",
      title: "Check-in por QR Code ou 1 Toque",
      badge: "ABA 03 • CHECK-IN",
      description:
        "Folha rápida de presença que abre 30 minutos antes da aula: aponte a câmera para o QR Code da recepção ou confirme com 1 toque, conforme o modo definido pela academia.",
      image: "media/screens/aluno-qrcode.webp",
    },
    {
      tab: "Evolução",
      icon: "military_tech",
      title: "Jornada, Radar Técnico & Conquistas",
      badge: "ABA 04 • EVOLUÇÃO",
      description:
        "Previsão do próximo grau baseada no seu ritmo semanal, linha do tempo até a Faixa Preta, mapa de frequência no tatame, radar de fundamentos avaliados pelo professor e conquistas.",
      image: "media/screens/aluno-evolucao.webp",
    },
    {
      tab: "Perfil",
      icon: "badge",
      title: "Carteirinha Digital & Dados do Atleta",
      badge: "ABA 05 • PERFIL",
      description:
        "Sua carteirinha digital da Blessed Academy (frente e verso com QR de matrícula), contato de emergência, horários da academia e preferências de avisos.",
      image: "media/screens/aluno-perfil.webp",
    },
  ],
  professor: [
    {
      tab: "Início",
      icon: "dashboard",
      title: "Painel Mestre & Frequência",
      badge: "MESTRE • INÍCIO",
      description:
        "Abra a chamada da aula atual, acompanhe indicadores de alunos ativos e check-ins do mês, gráfico de frequência (7, 30 ou 90 dias), distribuição por faixa, alunos prontos para graduar e ausentes há +14 dias.",
      image: "media/screens/prof-dashboard.webp",
    },
    {
      tab: "Aulas",
      icon: "calendar_month",
      title: "Grade Semanal & Turmas Fixas",
      badge: "MESTRE • AULAS",
      description:
        "Gerencie as aulas da semana com filtros por modalidade (Todas, Gi, No-Gi, Kids), acompanhe aulas ao vivo, ocupação por tatame e edite as turmas fixas da academia.",
      image: "media/screens/prof-grade.webp",
    },
    {
      tab: "Criar",
      icon: "add_circle",
      title: "Criação Rápida de Aulas, Eventos e Avisos",
      badge: "MESTRE • CRIAR",
      description:
        "Atalho central do professor para cadastrar nova aula avulsa, nova turma fixa semanal, criar eventos da academia ou enviar comunicados segmentados aos alunos.",
      image: "media/screens/prof-nova-aula.webp",
    },
    {
      tab: "Alunos",
      icon: "groups",
      title: "Diretório de Alunos, Entrada & Graduação",
      badge: "MESTRE • ALUNOS",
      description:
        "Aprove pedidos de entrada na academia, busque alunos por nome, filtre por categoria (Adultos, Kids, Prontos para Graduar) ou cor de faixa e acesse a ficha técnica completa.",
      image: "media/screens/prof-alunos.webp",
    },
    {
      tab: "Perfil",
      icon: "tune",
      title: "Credencial do Professor & Regras do Dojô",
      badge: "MESTRE • PERFIL",
      description:
        "Compartilhe o código de convite da academia, exiba o QR Code de check-in da recepção e configure aprovação de entrada, exigência de agendamento, aulas por grau e avisos automáticos.",
      image: "media/screens/prof-perfil.webp",
    },
  ],
};

module.exports = simulator;
