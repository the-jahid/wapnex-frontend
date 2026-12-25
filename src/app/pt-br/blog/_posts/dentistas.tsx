import { Conversa, Copiar, Note, Path, Steps, Table, TesteGratis, type PostContent } from "../_parts/pt";

export const dentistas: PostContent = {
  sections: [
    {
      id: "o-que-faz",
      title: "O que a secretária virtual faz e o que fica com a equipe",
      content: (
        <>
          <p>
            O paciente já marca consulta pelo WhatsApp: o app está em 99% dos smartphones do Brasil e 80% de quem fala com
            empresas por ele usa o canal para tirar dúvidas e pedir informações, segundo o Panorama Mobile Time/Opinion
            Box de fevereiro de 2025. Enquanto a recepção atende o balcão e o telefone, as mensagens ficam esperando. A
            secretária virtual responde essas mensagens e deixa o agendamento pronto para a equipe confirmar.
          </p>
          <Table
            caption="Como dividir o WhatsApp da clínica entre a IA e a equipe"
            head={["Tarefa", "Secretária com IA", "Equipe"]}
            rows={[
              ["Horários, endereço, estacionamento e convênios aceitos", "Responde na hora, com o que você escreveu", "Atualiza quando muda"],
              ["Dúvidas sobre tratamentos (limpeza, clareamento, aparelho, implante)", "Explica em linguagem simples", "Nada"],
              ["Agendamento", "Pede nome, motivo, convênio e melhor horário", "Confirma na agenda"],
              ["Lembrete na véspera", "Manda e entende a resposta do paciente", "Vê quem confirmou"],
              ["Remarcação", "Pergunta o novo dia e período", "Confirma o novo horário"],
              ["Valores", "Só o que a clínica decidiu informar", "Faz o orçamento depois da avaliação"],
              ["Dor forte, inchaço, sangramento ou trauma", "Chama a equipe na hora", "Encaixa ou orienta"],
              ["Diagnóstico e receita", "Nunca", "Só o dentista, na consulta"],
            ]}
          />
        </>
      ),
    },
    {
      id: "codigo-de-etica",
      title: "O que o Código de Ética Odontológica proíbe",
      content: (
        <>
          <p>
            O Código de Ética Odontológica (Resolução CFO-118/2012) vale para tudo o que a clínica divulga, e a IA fala em
            nome da clínica. O art. 44 considera infração ética, entre outras condutas:
          </p>
          <ul>
            <li>fazer publicidade “com preços, serviços gratuitos, modalidades de pagamento, ou outras formas que impliquem comercialização da Odontologia” (inciso I);</li>
            <li>“dar consulta, diagnóstico, prescrição de tratamento ou divulgar resultados clínicos por meio de qualquer veículo de comunicação de massa” (inciso V);</li>
            <li>“oferecer trabalho gratuito com intenção de autopromoção” (inciso IX).</li>
          </ul>
          <p>
            Na prática, a IA não faz campanha de preço (“clareamento por R$ 299 só hoje”), não oferece avaliação grátis
            como chamariz, não manda tabela de preços em massa e não opina sobre a foto de um dente. O código fala de
            publicidade. Responder no privado a um paciente que perguntou o valor é diferente de anunciar, mas a
            interpretação é do seu CRO. Na dúvida, deixe a IA informar valores só depois da avaliação.
          </p>
          <Note title="Dados de saúde são sensíveis.">
            A LGPD trata dados de saúde como dados pessoais sensíveis (art. 5º, II), e o código proíbe revelar fato
            sigiloso do paciente (art. 14). Peça pelo WhatsApp só o necessário para agendar e deixe a anamnese para a
            consulta.
          </Note>
        </>
      ),
    },
    {
      id: "confirmacao",
      title: "Como fazer a confirmação de consulta pelo WhatsApp",
      content: (
        <>
          <p>
            Na página <Path>Follow-ups</Path> do Wapnex você escreve uma regra em português, e a IA relê as conversas de
            tempos em tempos. Quando uma consulta combinada no chat for no dia seguinte, ela manda o lembrete. Se o
            paciente responder 1, ela agradece e registra a confirmação na conversa. Se responder 2, pergunta o novo dia e
            período e chama a equipe.
          </p>
          <p>
            O lembrete funciona para as consultas combinadas por WhatsApp. Para as marcadas por telefone ou no balcão, use
            os lembretes do seu sistema de agenda, ou conecte o sistema ao Wapnex em <Path>Tools</Path>, se ele tiver uma
            API.
          </p>
          <Copiar title="Regra de follow-up: lembrete na véspera">
            {`Se nesta conversa ficou combinada uma consulta para amanhã e o paciente ainda não confirmou, mande uma mensagem entre 9h e 18h com o dia, o horário, o nome do dentista e o endereço, e peça para responder 1 para confirmar ou 2 para remarcar.
Mande só um lembrete por consulta. Não mande nada se o paciente já confirmou, desmarcou ou pediu para não receber mensagens.`}
          </Copiar>
        </>
      ),
    },
    {
      id: "modelos",
      title: "Modelos de mensagem de confirmação de consulta odontológica",
      content: (
        <>
          <Copiar title="Confirmação na véspera">
            {`Olá, [nome]! Passando para lembrar da sua consulta amanhã, [dia], às [hora], com [Dr(a). Nome], na [Clínica], [endereço].
Responda 1 para confirmar ou 2 para remarcar.`}
          </Copiar>
          <Copiar title="Quando o paciente não confirma">
            {`Oi, [nome], tudo bem? Ainda não tivemos sua confirmação para amanhã às [hora]. Se não puder vir, sem problema: responda 2 e encontramos outro horário. Assim liberamos a vaga para outro paciente.`}
          </Copiar>
          <Copiar title="Boas-vindas para a primeira consulta">
            {`Seja bem-vindo(a) à [Clínica], [nome]! Sua primeira consulta é [dia] às [hora]. Traga um documento com foto e a carteirinha do convênio, se tiver, e chegue 10 minutos antes para o cadastro. Estacionamento: [informação].`}
          </Copiar>
          <Copiar title="Acompanhamento depois do procedimento">
            {`Oi, [nome], aqui é da [Clínica]. Como você está depois do procedimento de ontem? Siga as orientações que [Dr(a). Nome] passou. Se sentir dor forte, inchaço que aumenta ou sangramento que não para, responda aqui que a equipe fala com você.`}
          </Copiar>
        </>
      ),
    },
    {
      id: "exemplo",
      title: "Exemplo: dor de dente num domingo à noite",
      content: (
        <>
          <Conversa
            label="Exemplo de conversa com uma clínica odontológica"
            lines={[
              { who: "Juliana", text: "Oi, tô com muita dor no dente desde ontem e o rosto começou a inchar. Vocês atendem urgência?" },
              { who: "Clínica Sorriso", ai: true, text: "Oi, Juliana, sinto muito pela dor. Vou chamar agora a nossa equipe para ver o primeiro horário de urgência. Se tiver febre ou dificuldade para engolir ou respirar, procure um pronto atendimento agora." },
              { who: "Clínica Sorriso", ai: true, text: "Para adiantar, me diga seu nome completo e se você tem convênio." },
              { who: "Juliana", text: "Juliana Martins, tenho [convênio]" },
              { who: "Clínica Sorriso", ai: true, text: "Obrigada, Juliana. A Dra. Paula já recebeu seu recado e responde por aqui o quanto antes." },
            ]}
          />
          <p>
            A Dra. Paula recebe um aviso no WhatsApp com o nome, o convênio e o resumo, e a conversa fica marcada em
            vermelho no painel. A IA não tentou adivinhar a causa da dor nem sugeriu remédio.
          </p>
        </>
      ),
    },
    {
      id: "como-configurar",
      title: "Como configurar a secretária virtual da clínica, grátis",
      content: (
        <>
          <Steps>
            <li>Crie uma conta grátis no Wapnex e conecte o número da clínica lendo o QR code, como no WhatsApp Web. Não precisa de chave de API da Meta.</li>
            <li>Em <Path>Knowledge Base</Path> (base de conhecimento), escreva horários, endereço, estacionamento, convênios aceitos, os dentistas e suas especialidades, os tratamentos e o que a clínica decidiu informar sobre valores.</li>
            <li>Cole as instruções abaixo no <Path>System prompt</Path> do agente.</li>
            <li>No cartão <Path>Human Intervention</Path>, descreva as urgências (dor forte, inchaço, sangramento, trauma, dente quebrado) e informe o WhatsApp de quem recebe o aviso.</li>
            <li>Em <Path>Follow-ups</Path>, cole a regra do lembrete na véspera.</li>
            <li>Ligue <Path>Reply to voice messages</Path>, porque muito paciente manda áudio.</li>
          </Steps>
          <Copiar title="Instruções da secretária virtual">
            {`Você é a secretária virtual da [Clínica], uma clínica odontológica em [bairro, cidade].
Responda com simpatia e em poucas frases, usando só as informações da clínica.
Para agendar, pergunte uma coisa por vez: nome completo, motivo da consulta, se tem convênio e o melhor dia e período. Depois diga que a recepção confirma o horário por aqui. Nunca diga que a consulta está marcada antes disso.
Nunca faça diagnóstico, nunca sugira remédio e nunca avalie fotos de dentes. Diga que o dentista avalia na consulta.
Não ofereça promoções, descontos ou avaliação gratuita. Sobre valores, responda apenas: "[o que a clínica decidir informar]".
Se o paciente tiver dor forte, inchaço, sangramento, trauma ou dente quebrado, chame uma pessoa da equipe na hora.
Peça só os dados necessários para agendar e nunca peça exames ou histórico de saúde pelo WhatsApp.`}
          </Copiar>
          <TesteGratis>
            Responda pacientes em segundos, à noite e no fim de semana, e mande os lembretes sem esforço. O Wapnex é 100%
            grátis, sem chave de API da Meta e sem limite de respostas.
          </TesteGratis>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "A IA pode agendar consulta no WhatsApp da clínica?",
      a: "Ela coleta tudo o que a recepção precisa (nome, motivo, convênio e melhor horário) e avisa que a equipe confirma. Se a sua agenda tiver uma API, você pode conectá-la em Tools para a IA consultar ou criar horários.",
    },
    {
      q: "Como fazer a confirmação de consulta pelo WhatsApp?",
      a: "Escreva uma regra na página Follow-ups: quando a consulta combinada no chat for no dia seguinte, a IA manda o lembrete e pede 1 para confirmar ou 2 para remarcar. Ela entende a resposta e chama a equipe quando o paciente quer outro horário.",
    },
    {
      q: "A secretária virtual pode informar preço de tratamento?",
      a: "O Código de Ética Odontológica proíbe publicidade com preços, serviços gratuitos e modalidades de pagamento. A IA responde só o que a clínica escrever nas instruções, e o mais seguro é informar o valor do tratamento depois da avaliação.",
    },
    {
      q: "A IA pode avaliar a foto de um dente?",
      a: "Não deve. Diagnóstico é do dentista, na consulta. A IA agradece a foto, diz que o dentista vai avaliar e chama a equipe se for urgência.",
    },
    {
      q: "Funciona com o WhatsApp Business que a clínica já usa?",
      a: "Sim. Funciona no WhatsApp e no WhatsApp Business. A clínica mantém o número e as conversas, e a recepção continua respondendo pelo celular quando quiser.",
    },
    {
      q: "Quanto custa uma secretária virtual com IA para dentistas?",
      a: "Com o Wapnex, nada. É 100% grátis, sem teste, sem plano pago, sem chave de API da Meta e sem limite de respostas.",
    },
  ],
  sources: [
    { title: "Código de Ética Odontológica (Resolução CFO-118/2012, edição atualizada em 2023), publicado pelo CRO-MG", url: "https://cromg.org.br/wp-content/uploads/2023/12/codigodeetica2023.pdf" },
    { title: "Lei 13.709/2018, Lei Geral de Proteção de Dados (art. 5º)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" },
    { title: "Panorama Mobile Time/Opinion Box: Assistentes de IA e mensageria no Brasil (fevereiro de 2025)", url: "https://pesquisas.mobiletime.com.br/download/35729/" },
  ],
};
