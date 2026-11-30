const showcase = {
  aluno: [
    {
      id: "aluno-inicio",
      badge: "PASSO 01",
      badgeColor: "text-primary",
      icon: "touch_app",
      title: "Início & Check-in",
      description:
        "Próxima aula do dia, agendamento ou confirmação de presença, calendário semanal de treinos, progresso rumo ao próximo grau e eventos.",
      image: "media/screens/aluno-inicio.webp",
      alt: "Tela de Início e Check-in do Aluno",
    },
    {
      id: "aluno-evolucao",
      badge: "PROGRESSÃO",
      badgeColor: "text-tertiary",
      icon: "radar",
      title: "Evolução & Radar",
      description:
        "Contador de aulas para o próximo grau com previsão de data, régua até a faixa preta, frequência no tatame, radar de fundamentos e conquistas.",
      image: "media/screens/aluno-evolucao.webp",
      alt: "Tela de Evolução Técnica e Radar",
    },
    {
      id: "aluno-treinos",
      badge: "EM BREVE",
      badgeColor: "text-secondary",
      icon: "video_library",
      title: "Trilha de Técnicas (Prévia)",
      description:
        "Prévia visual da futura área de trilhas de estudo por graduação (atualmente exibida como 'Em breve' para uma próxima versão do app).",
      image: "media/screens/aluno-treinos.webp",
      alt: "Prévia da Trilha de Técnicas do Aluno",
    },
    {
      id: "aluno-perfil",
      badge: "PASSE DIGITAL",
      badgeColor: "text-primary",
      icon: "badge",
      title: "Credencial de Atleta",
      description:
        "Carteirinha digital frente e verso com QR Code de matrícula, tempo de tatame, contato de emergência, dados da academia e preferências.",
      image: "media/screens/aluno-perfil.webp",
      alt: "Credencial Digital com QR Code",
    },
  ],
  alunoExtras: [
    {
      id: "aluno-qrcode",
      badge: "LEITOR QR",
      badgeColor: "text-primary",
      icon: "qr_code_scanner",
      title: "Leitura Rápida no Tatame",
      description:
        "Folha de check-in para escanear o QR Code da recepção com a câmera ou confirmar presença com 1 toque na janela da aula.",
      image: "media/screens/aluno-qrcode.webp",
      alt: "Modal de Leitura de QR Code no Check-in",
    },
    {
      id: "aluno-editar-perfil",
      badge: "CATEGORIA IBJJF",
      badgeColor: "text-secondary",
      icon: "monitor_weight",
      title: "Peso & Emergência",
      description:
        "Edição de dados pessoais, cálculo automático de categoria de peso IBJJF (ex: 76kg Leve), bio, Instagram e contato de emergência.",
      image: "media/screens/aluno-editar-perfil.webp",
      alt: "Edição de Perfil e Peso IBJJF do Aluno",
    },
  ],
  professor: [
    {
      id: "prof-dashboard",
      badge: "MESTRE",
      badgeColor: "text-primary",
      icon: "dashboard",
      title: "Dashboard Geral",
      description:
        "Chamada da aula ao vivo, gráfico de frequência por período, distribuição de faixas, alunos prontos para graduar e alerta de ausentes.",
      image: "media/screens/prof-dashboard.webp",
      alt: "Dashboard Geral do Professor",
    },
    {
      id: "prof-grade",
      badge: "GRADE",
      badgeColor: "text-tertiary",
      icon: "calendar_today",
      title: "Grade & Aulas ao Vivo",
      description:
        "Controle de turmas fixas e aulas da semana (Gi, No-Gi, Kids e Livre), ocupação por tatame e gerenciamento de vagas e lista de espera.",
      image: "media/screens/prof-grade.webp",
      alt: "Grade de Horários da Academia",
    },
    {
      id: "prof-alunos",
      badge: "GRADUAÇÃO",
      badgeColor: "text-secondary",
      icon: "workspace_premium",
      title: "Gestão de Alunos & Faixas",
      description:
        "Aprovação de pedidos de entrada, busca por nome, contagem por cor de faixa (Adulto e Kids) e filtro rápido de prontos para graduar.",
      image: "media/screens/prof-alunos.webp",
      alt: "Gestão de Alunos e Faixas",
    },
    {
      id: "prof-comunicado",
      badge: "NOTIFICAÇÃO",
      badgeColor: "text-primary",
      icon: "campaign",
      title: "Avisos do Tatame",
      description:
        "Disparo de comunicados para Todos, Adultos ou Kids e responsáveis, além de mensagens individuais pela ficha do aluno.",
      image: "media/screens/prof-comunicado.webp",
      alt: "Avisos e Comunicados do Dojô",
    },
  ],
  professorExtras: [
    {
      id: "prof-matricula",
      badge: "ENTRADA",
      badgeColor: "text-primary",
      icon: "person_add",
      title: "Cadastro & Graduação Inicial",
      description:
        "Os alunos entram com o código da academia informando faixa e graus, e o professor aprova a entrada e gerencia a ficha técnica.",
      image: "media/screens/prof-matricula.webp",
      alt: "Tela de Cadastro de Aluno e Faixa",
    },
    {
      id: "prof-nova-aula",
      badge: "TURMAS",
      badgeColor: "text-tertiary",
      icon: "add_circle",
      title: "Cadastro de Nova Aula",
      description:
        "Criação de aulas avulsas ou turmas fixas semanais (Gi, No-Gi, Kids ou Livre), definindo professor, tatame, horário, duração e vagas.",
      image: "media/screens/prof-nova-aula.webp",
      alt: "Tela de Cadastro de Nova Aula",
    },
    {
      id: "prof-novo-evento",
      badge: "EVENTOS",
      badgeColor: "text-secondary",
      icon: "event",
      title: "Criação de Eventos",
      description:
        "Agende cerimônias de Graduação, Seminários, Campeonatos e eventos Kids com lista de confirmação de presença dos alunos.",
      image: "media/screens/prof-novo-evento.webp",
      alt: "Tela de Cadastro de Novo Evento",
    },
    {
      id: "prof-perfil",
      badge: "CONFIGURAÇÕES",
      badgeColor: "text-primary",
      icon: "tune",
      title: "Regras da Academia",
      description:
        "Credencial do professor, código de convite, QR Code da recepção, regras de entrada, modo de check-in, aulas por grau e avisos.",
      image: "media/screens/prof-perfil.webp",
      alt: "Perfil do Professor e Regras de Graduação",
    },
    {
      id: "prof-editar-perfil",
      badge: "PERFIL PÚBLICO",
      badgeColor: "text-tertiary",
      icon: "manage_accounts",
      title: "Dados Públicos do Professor",
      description:
        "Edição do nome exibido, bio de apresentação para os alunos, telefone de contato e perfil do Instagram.",
      image: "media/screens/prof-editar-perfil.webp",
      alt: "Edição de Perfil do Professor",
    },
  ],
};

module.exports = showcase;
