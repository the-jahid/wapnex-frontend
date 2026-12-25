import { Conversa, Copiar, Note, Path, Steps, Table, TesteGratis, type PostContent } from "../_parts/pt";

export const estetica: PostContent = {
  sections: [
    {
      id: "por-que-responder-rapido",
      title: "Por que o “quanto custa?” precisa de resposta na hora",
      content: (
        <>
          <p>
            O Brasil é um dos maiores mercados de estética do mundo. Em 2024 o país fez 3.123.758 procedimentos estéticos
            com cirurgiões plásticos, atrás só dos Estados Unidos, e ficou em primeiro lugar em cirurgias, segundo a
            pesquisa global da ISAPS. Esses números contam só o que cirurgiões plásticos fazem. Clínicas de
            biomédicos, dentistas, fisioterapeutas e esteticistas ficam de fora, e são muitas.
          </p>
          <Table
            caption="Procedimentos não cirúrgicos mais feitos no Brasil em 2024, por cirurgiões plásticos (ISAPS)"
            head={["Procedimento", "Quantidade", "Parte do total"]}
            rows={[
              ["Toxina botulínica", "351.488", "45,7%"],
              ["Ácido hialurônico", "176.069", "22,9%"],
              ["Firmeza da pele sem cirurgia", "60.422", "7,9%"],
              ["Total de procedimentos não cirúrgicos", "769.245", "100%"],
            ]}
          />
          <p>
            Quem vê um anúncio no Instagram e chama no WhatsApp costuma perguntar o preço em várias clínicas. A Harvard
            Business Review analisou 1,25 milhão de contatos de vendas e viu que as empresas que tentaram responder em até
            uma hora tiveram quase 7 vezes mais chance de qualificar o contato do que as que esperaram uma hora a mais.
            Quem responde às 23h, enquanto a cliente ainda está com o celular na mão, sai na frente.
          </p>
        </>
      ),
    },
    {
      id: "o-que-a-ia-responde",
      title: "O que a IA responde e o que fica com a profissional",
      content: (
        <Table
          caption="Como dividir o atendimento da clínica de estética entre a IA e a equipe"
          head={["Assunto", "IA", "Profissional ou equipe"]}
          rows={[
            ["Preço", "Diz o valor ou a faixa que você definiu e explica que o valor final sai na avaliação", "Fecha o orçamento"],
            ["Como funciona o procedimento", "Explica duração, número de sessões e intervalo, com o seu texto", "Nada"],
            ["Preparo e cuidados depois", "Repete as orientações que você escreveu", "Orienta cada caso"],
            ["Avaliação", "Pergunta o procedimento, o dia e o período preferidos", "Confirma o horário"],
            ["Sinal pelo Pix", "Manda a chave e a regra do sinal e recebe a foto do comprovante", "Confere o pagamento"],
            ["Qual procedimento fazer, dose, resultado", "Nunca indica nem promete", "Decide na avaliação"],
            ["Gravidez, alergia, remédios, doenças, reação depois do procedimento", "Chama a equipe na hora", "Assume a conversa"],
          ]}
        />
      ),
    },
    {
      id: "exemplo",
      title: "Exemplo: “quanto é o botox?” às 23h",
      content: (
        <>
          <Conversa
            label="Exemplo de conversa com uma clínica de estética"
            lines={[
              { who: "Fernanda", text: "Oi! Vi o anúncio de vocês. Quanto é o botox?" },
              { who: "Clínica Bella Pele", ai: true, text: "Oi, Fernanda! A aplicação de toxina botulínica começa em R$ 990 para três regiões (testa, glabela e pés de galinha). O valor final é definido na avaliação com a Dra. Camila, que vê o que faz sentido para você." },
              { who: "Fernanda", text: "Dói? Quanto tempo dura?" },
              { who: "Clínica Bella Pele", ai: true, text: "A aplicação leva cerca de 20 minutos e usamos pomada anestésica. A duração varia de pessoa para pessoa, e a Dra. Camila explica isso na avaliação. Quer agendar? Temos avaliação de segunda a sábado." },
              { who: "Fernanda", text: "Quero, sábado de manhã" },
              { who: "Clínica Bella Pele", ai: true, text: "Perfeito! Para garantir o horário pedimos um sinal de R$ 100 pelo Pix, descontado no procedimento. A chave é o CNPJ 12.345.678/0001-90. Me manda o comprovante por aqui e a equipe confirma seu horário de sábado." },
            ]}
          />
          <p>
            A recepção abre o WhatsApp de manhã com a cliente interessada, o dia escolhido e o comprovante na conversa. A
            IA não prometeu resultado e não disse quanto tempo o efeito dura para a Fernanda.
          </p>
        </>
      ),
    },
    {
      id: "como-configurar",
      title: "Como configurar a IA da sua clínica de estética, grátis",
      content: (
        <>
          <Steps>
            <li>Crie uma conta grátis no Wapnex e conecte o número da clínica lendo o QR code, como no WhatsApp Web. Não precisa de chave de API da Meta.</li>
            <li>Em <Path>Knowledge Base</Path> (base de conhecimento), escreva cada procedimento: o que é, para quem é indicado em termos gerais, duração, sessões, preparo, cuidados depois e o valor ou a faixa que você quer informar.</li>
            <li>Em <Path>Images & Files</Path>, envie o folder dos protocolos e fotos do espaço e diga quando mandar cada um.</li>
            <li>Cole as instruções abaixo no <Path>System prompt</Path> do agente, com a sua regra de sinal.</li>
            <li>No cartão <Path>Human Intervention</Path>, descreva quando chamar a equipe e informe o WhatsApp que recebe o aviso.</li>
            <li>Ligue <Path>Read photos</Path> para a IA receber o comprovante do Pix e <Path>Reply to voice messages</Path> para os áudios.</li>
          </Steps>
          <Copiar title="Instruções da IA da clínica de estética">
            {`Você é a atendente virtual da [Clínica], uma clínica de estética em [bairro, cidade].
Responda com simpatia, em poucas frases, usando só as informações da clínica.
Quando perguntarem o preço, diga o valor ou a faixa da base de conhecimento e explique que o valor final é definido na avaliação.
Nunca indique qual procedimento a pessoa deve fazer, nunca fale de doses e nunca prometa resultado ou duração do efeito. Diga que a profissional avalia isso pessoalmente.
Para agendar a avaliação, pergunte o procedimento de interesse e o melhor dia e período. Depois explique o sinal: [valor], pelo Pix [chave], descontado no procedimento. Diga que a equipe confirma o horário depois de conferir o comprovante. Nunca diga que o pagamento foi confirmado.
Se a pessoa estiver grávida ou amamentando, tiver alergia, doença ou usar remédios, ou contar uma reação depois de um procedimento, chame uma pessoa da equipe.`}
          </Copiar>
          <TesteGratis>
            Responda cada “quanto custa?” em segundos, até de madrugada, e acorde com avaliações para confirmar. O Wapnex é
            100% grátis, sem chave de API da Meta e sem limite de respostas.
          </TesteGratis>
        </>
      ),
    },
    {
      id: "modelos",
      title: "Modelos de mensagem para clientes de estética",
      content: (
        <>
          <p>
            As duas primeiras são regras para a página <Path>Follow-ups</Path> do Wapnex, que relê as conversas e manda a
            mensagem só quando a condição acontece. As outras são para a equipe mandar.
          </p>
          <Copiar title="Regra de follow-up para quem pediu preço e sumiu">
            {`Se a pessoa perguntou o preço de um procedimento, não agendou a avaliação e não responde há 2 dias, mande uma única mensagem curta: pergunte se ficou alguma dúvida sobre o procedimento e ofereça um horário de avaliação nesta semana.
Não ofereça desconto e não escreva de novo para quem disse que não tem interesse.`}
          </Copiar>
          <Copiar title="Regra de lembrete da sessão">
            {`Se nesta conversa ficou combinada uma sessão ou avaliação para amanhã, mande entre 9h e 18h um lembrete com o dia, o horário, o endereço e o preparo do procedimento, e peça para responder 1 para confirmar ou 2 para remarcar.`}
          </Copiar>
          <Copiar title="Mensagem no dia seguinte ao procedimento">
            {`Oi, [nome]! Aqui é da [Clínica]. Como você está depois do procedimento de ontem? Lembre de [cuidado principal]. Se notar algo diferente do que a [profissional] explicou, responda aqui que a equipe fala com você.`}
          </Copiar>
          <Copiar title="Mensagem para agendar a manutenção">
            {`Oi, [nome], tudo bem? Já faz [x] meses do seu [procedimento], e a [profissional] costuma rever nesse período. Quer que eu veja um horário para você na próxima semana?`}
          </Copiar>
        </>
      ),
    },
    {
      id: "cuidados",
      title: "Cuidados com o conselho profissional e com a LGPD",
      content: (
        <>
          <p>
            Cada profissional segue as regras de publicidade do próprio conselho: médicos, dentistas, biomédicos,
            fisioterapeutas e enfermeiros têm normas diferentes, inclusive sobre preços e fotos de antes e depois. Escreva
            as instruções da IA de acordo com as regras de quem atende na sua clínica.
          </p>
          <Note title="Fotos e dados de saúde pedem cuidado.">
            A LGPD trata dados de saúde como dados pessoais sensíveis (art. 5º, II). Não mande fotos de antes e depois
            sem autorização por escrito da cliente e sem conferir as regras do seu conselho, e peça pelo WhatsApp só o
            necessário para agendar.
          </Note>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "O que uma IA para clínica de estética faz no WhatsApp?",
      a: "Ela responde a qualquer hora as dúvidas sobre procedimentos, preços, preparo e cuidados depois, agenda a avaliação, manda a regra do sinal e lembra quem pediu preço e sumiu. A equipe confirma os horários e assume os casos de saúde.",
    },
    {
      q: "A IA pode informar o preço dos procedimentos?",
      a: "Ela informa exatamente o valor ou a faixa que você escrever e explica que o valor final sai na avaliação. Confira antes as regras do conselho de quem atende na clínica, porque algumas profissões têm limites para divulgar preços.",
    },
    {
      q: "A IA confirma o pagamento do sinal pelo Pix?",
      a: "Ela recebe a foto do comprovante e avisa que a equipe vai conferir, mas não confirma o pagamento. Quem confere o extrato e confirma o horário é a equipe.",
    },
    {
      q: "Ela responde mensagens de áudio?",
      a: "Sim. O Wapnex transcreve áudios de até cinco minutos e responde por escrito, no idioma em que a cliente escreveu.",
    },
    {
      q: "Funciona com o WhatsApp Business que a clínica já usa?",
      a: "Sim. Você mantém o número e as conversas, e o Wapnex entra como aparelho conectado. A equipe pode responder pelo celular quando quiser e pausar a IA em qualquer conversa.",
    },
    {
      q: "Quanto custa uma secretária com IA para clínica de estética?",
      a: "Com o Wapnex, nada. É 100% grátis, sem teste, sem plano pago, sem chave de API da Meta e sem limite de respostas.",
    },
  ],
  sources: [
    { title: "ISAPS: International Survey on Aesthetic/Cosmetic Procedures performed in 2024 (relatório completo)", url: "https://www.isaps.org/media/razfvmsk/isaps-global-survey-2024.pdf" },
    { title: "ISAPS: Global Survey 2024, relatório e comunicados", url: "https://www.isaps.org/discover/about-isaps/global-statistics/global-survey-2024-full-report-and-press-releases/" },
    { title: "Harvard Business Review: The short life of online sales leads (2011)", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
    { title: "Lei 13.709/2018, Lei Geral de Proteção de Dados (art. 5º)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" },
  ],
};
