import { Conversa, Copiar, Note, Path, Steps, Table, TesteGratis, type PostContent } from "../_parts/pt";

export const academias: PostContent = {
  sections: [
    {
      id: "mercado",
      title: "Por que a academia perde aluno no WhatsApp",
      content: (
        <>
          <p>
            O Brasil tem mais de 45 mil academias e 14,7 milhões de alunos, segundo os dados mais recentes da Health &
            Fitness Association, publicados no relatório global de 2026. Isso é só 7% da população: ainda há muita gente
            para conquistar, e quase todo mundo começa do mesmo jeito, mandando “quanto é a mensalidade?” no WhatsApp. O
            app está em 99% dos smartphones do país, segundo o Panorama Mobile Time/Opinion Box de fevereiro de 2025.
          </p>
          <p>
            Essa mensagem chega às 21h, quando a recepção está lotada, ou no domingo, quando ninguém está olhando. Quem não
            recebe resposta pergunta na academia do lado. A Harvard Business Review viu, em 1,25 milhão de contatos de
            vendas, que as empresas que tentaram responder em até uma hora tiveram quase 7 vezes mais chance de qualificar
            o contato do que as que esperaram uma hora a mais.
          </p>
        </>
      ),
    },
    {
      id: "o-que-a-ia-responde",
      title: "O que a IA responde no WhatsApp da academia",
      content: (
        <Table
          caption="As perguntas mais comuns e o que a IA faz com cada uma"
          head={["Pergunta", "O que a IA faz"]}
          rows={[
            ["Quanto é a mensalidade?", "Mostra os planos (mensal, trimestral, anual ou recorrente) com os valores que você definiu e pergunta qual combina mais"],
            ["Tem taxa de matrícula ou fidelidade?", "Explica a regra do contrato, sem inventar condição"],
            ["Qual o horário? Abre feriado?", "Responde com o horário de cada dia e os feriados que você listou"],
            ["Tem aula de quê?", "Manda a grade de aulas em PDF ou imagem"],
            ["Posso fazer uma aula experimental?", "Explica como funciona e pergunta o dia e o horário"],
            ["Tem estacionamento? Onde fica?", "Manda o endereço e o que você escreveu sobre estacionamento"],
            ["Quero cancelar", "Explica a regra e chama a recepção, sem dificultar"],
            ["Tenho uma lesão, posso treinar?", "Não orienta e chama a equipe ou sugere a avaliação física"],
          ]}
        />
      ),
    },
    {
      id: "aula-experimental",
      title: "Como agendar a aula experimental pelo WhatsApp",
      content: (
        <>
          <p>
            Cada academia tem a sua regra (uma aula, um dia ou uma semana), então escreva a sua na base de conhecimento.
            O caminho que funciona é curto:
          </p>
          <ol>
            <li>A IA pergunta o objetivo (emagrecer, ganhar massa, condicionamento, uma modalidade) e o melhor horário.</li>
            <li>Ela sugere a aula ou o horário da musculação que combina e diz o que levar: roupa, tênis, garrafa e documento.</li>
            <li>A recepção confirma o horário na mesma conversa.</li>
            <li>Na véspera, a regra de follow-up manda o lembrete.</li>
            <li>No dia seguinte à aula, ela pergunta como foi e mostra o plano que combina com o que a pessoa contou.</li>
          </ol>
        </>
      ),
    },
    {
      id: "exemplo",
      title: "Exemplo: um interessado às 21h30",
      content: (
        <>
          <Conversa
            label="Exemplo de conversa com uma academia"
            lines={[
              { who: "Bruno", text: "Boa noite, quanto tá a mensalidade?" },
              { who: "Academia Movimento", ai: true, text: "Boa noite, Bruno! Temos três planos: mensal por R$ 129, recorrente por R$ 99 por mês com 12 meses de fidelidade e anual à vista por R$ 1.068. Todos com musculação e aulas coletivas. Qual é o seu objetivo?" },
              { who: "Bruno", text: "Perder uns 8 kg. Mas queria testar antes" },
              { who: "Academia Movimento", ai: true, text: "Dá pra testar, sim! A aula experimental é grátis e você treina com acompanhamento de um professor. Qual horário fica melhor: manhã cedo, almoço ou noite?" },
              { who: "Bruno", text: "Noite, depois das 19h" },
              { who: "Academia Movimento", ai: true, text: "Perfeito. Traga roupa de treino, tênis, uma garrafa de água e um documento. A recepção confirma amanhã por aqui o dia da sua aula, depois das 19h." },
            ]}
          />
          <p>
            A recepção abre o WhatsApp com o Bruno pronto para agendar: objetivo, horário e interesse no plano. Ninguém
            precisou responder fora do expediente.
          </p>
        </>
      ),
    },
    {
      id: "como-configurar",
      title: "Como configurar a IA no WhatsApp da academia, grátis",
      content: (
        <>
          <Steps>
            <li>Crie uma conta grátis no Wapnex e conecte o número da academia lendo o QR code, como no WhatsApp Web. Não precisa de chave de API da Meta.</li>
            <li>Em <Path>Knowledge Base</Path> (base de conhecimento), escreva os planos com valores, taxa de matrícula, fidelidade, regra de cancelamento, horários, feriados, modalidades, regra da aula experimental, endereço e estacionamento.</li>
            <li>Em <Path>Images & Files</Path>, envie a grade de aulas e diga para mandar quando perguntarem pelas aulas.</li>
            <li>Cole as instruções abaixo no <Path>System prompt</Path> do agente.</li>
            <li>No cartão <Path>Human Intervention</Path>, descreva quando chamar a recepção (lesão, reclamação, cancelamento, cobrança) e informe o WhatsApp que recebe o aviso.</li>
            <li>Em <Path>Follow-ups</Path>, cole as regras de lembrete e de pós-aula do fim desta página.</li>
          </Steps>
          <Copiar title="Instruções da IA da academia">
            {`Você é o atendente virtual da [Academia], em [bairro, cidade].
Responda com energia e em poucas frases, usando só as informações da academia. Nunca invente preço, promoção ou condição.
Quando perguntarem o preço, mostre os planos e pergunte o objetivo da pessoa para indicar o que combina mais.
Ofereça a aula experimental a quem ainda não é aluno: pergunte o objetivo e o melhor horário e diga que a recepção confirma o dia por aqui.
Não dê orientação de treino, dieta ou saúde. Se a pessoa falar de lesão, dor ou problema de saúde, sugira a avaliação física e chame a equipe.
Se a pessoa quiser cancelar ou reclamar de uma cobrança, explique a regra com educação e chame a recepção. Nunca dificulte o cancelamento.`}
          </Copiar>
          <TesteGratis>
            Responda cada “quanto é a mensalidade?” em segundos, até no domingo, e encha a agenda de aulas experimentais. O
            Wapnex é 100% grátis, sem chave de API da Meta e sem limite de respostas.
          </TesteGratis>
        </>
      ),
    },
    {
      id: "mensagens-para-alunos",
      title: "Mensagens para alunos ausentes, inativos e ex-alunos",
      content: (
        <>
          <p>
            A IA sabe o que foi dito na conversa, mas não sabe quem passou na catraca. As regras de follow-up abaixo
            funcionam a partir da conversa. As mensagens para alunos ausentes, inativos e ex-alunos são para a recepção
            mandar com a lista do seu sistema, ou para a IA, se você conectar o sistema em <Path>Tools</Path>.
          </p>
          <Copiar title="Regra de follow-up: lembrete da aula experimental">
            {`Se nesta conversa ficou confirmada uma aula experimental para amanhã, mande entre 9h e 19h um lembrete com o horário, o endereço e o que levar.`}
          </Copiar>
          <Copiar title="Regra de follow-up: depois da aula experimental">
            {`Se a pessoa fez a aula experimental ontem e ainda não fechou um plano, mande uma única mensagem perguntando como foi a aula e lembrando o plano que combina com o objetivo que ela contou. Não ofereça desconto que não esteja na base de conhecimento.`}
          </Copiar>
          <Copiar title="Mensagem de boas-vindas para novos alunos">
            {`Seja bem-vindo(a) à [Academia], [nome]! 💪 Seu plano [plano] já está ativo. Horário: [horário]. Para marcar sua avaliação física, é só responder aqui. Qualquer dúvida sobre treino, fale com os professores no salão.`}
          </Copiar>
          <Copiar title="Mensagem para aluno ausente (7 a 15 dias)">
            {`Oi, [nome]! Sentimos sua falta aqui na [Academia] esta semana. Está tudo bem? Se a rotina apertou, me conta o melhor horário para você que eu te mostro as aulas desse período.`}
          </Copiar>
          <Copiar title="Mensagem para aluno inativo (mais de 30 dias)">
            {`Oi, [nome], aqui é da [Academia]. Faz um tempo que você não aparece, e recomeçar é sempre mais fácil com um plano. Quer marcar uma reavaliação gratuita para ajustarmos seu treino ao momento atual?`}
          </Copiar>
          <Copiar title="Mensagem para ex-aluno">
            {`Oi, [nome]! Aqui é da [Academia]. Estamos com [novidade: nova sala, novo horário, nova modalidade] e lembramos de você. Se quiser voltar, é só responder aqui que eu te conto as condições para ex-alunos.`}
          </Copiar>
          <Copiar title="Mensagem de aniversário para alunos">
            {`Feliz aniversário, [nome]! 🎉 Toda a equipe da [Academia] deseja um ano cheio de saúde e treinos. Seu presente: [presente, por exemplo uma aula de convidado para trazer alguém].`}
          </Copiar>
          <Note title="Mande só para quem é ou foi aluno.">
            Use números de alunos que deram o contato à academia, mande uma mensagem por vez e pare de escrever para quem
            pedir. Mensagem em massa para quem não conhece a academia costuma ser denunciada como spam.
          </Note>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Como funciona uma IA no WhatsApp para academia?",
      a: "Ela lê as mensagens que chegam no número da academia e responde na hora, com os planos, horários, aulas e regras que você escreveu. Também agenda a aula experimental e chama a recepção quando o assunto é lesão, cobrança ou cancelamento.",
    },
    {
      q: "A IA consegue agendar a aula experimental?",
      a: "Ela pergunta o objetivo e o melhor horário e deixa tudo pronto para a recepção confirmar. Se o seu sistema de agenda tiver uma API, você pode conectá-lo em Tools para a IA ver ou criar os horários.",
    },
    {
      q: "Que mensagem mandar para aluno ausente da academia?",
      a: "Uma mensagem curta e pessoal, sem cobrança nem pressão: diga que sentiu falta, pergunte se está tudo bem e ofereça ajuda com um horário que caiba na rotina. Mande uma vez e pare se a pessoa pedir.",
    },
    {
      q: "A IA sabe quais alunos pararam de treinar?",
      a: "Não sozinha. Ela só conhece as conversas do WhatsApp. Para usar a frequência da catraca, conecte o seu sistema em Tools ou mande as mensagens de alunos ausentes a partir da lista do sistema.",
    },
    {
      q: "Funciona com o WhatsApp Business que a academia já usa?",
      a: "Sim. Você mantém o número e as conversas, e o Wapnex entra como aparelho conectado. A recepção pode responder pelo celular e pausar a IA em qualquer conversa.",
    },
    {
      q: "Quanto custa uma IA de atendimento para academia?",
      a: "Com o Wapnex, nada. É 100% grátis, sem teste, sem plano pago, sem chave de API da Meta e sem limite de respostas.",
    },
  ],
  sources: [
    { title: "SGB Media: HFA report, gyms driving double-digit revenue global growth (dados do Brasil no relatório global da Health & Fitness Association)", url: "https://sgbonline.com/hfa-report-gyms-driving-double-digit-revenue-global-growth-in-2025/" },
    { title: "Harvard Business Review: The short life of online sales leads (2011)", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
    { title: "Panorama Mobile Time/Opinion Box: Assistentes de IA e mensageria no Brasil (fevereiro de 2025)", url: "https://pesquisas.mobiletime.com.br/download/35729/" },
  ],
};
