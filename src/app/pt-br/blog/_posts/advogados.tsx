import { Conversa, Copiar, Note, Path, Steps, Table, TesteGratis, type PostContent } from "../_parts/pt";

export const advogados: PostContent = {
  sections: [
    {
      id: "o-que-a-oab-permite",
      title: "O que a OAB diz sobre chatbot",
      content: (
        <>
          <p>
            As regras de marketing jurídico estão no Provimento 205/2021 do Conselho Federal da OAB, de 15 de julho de
            2021. O Anexo Único do provimento tem um item só para chatbot, e ele é claro:
          </p>
          <p className="post-quote">
            “Permitida a utilização para o fim de facilitar a comunicação ou melhorar a prestação de serviços jurídicos,
            não podendo afastar a pessoalidade da prestação do serviço jurídico, nem suprimir a imagem, o poder decisório e
            as responsabilidades do profissional. É possível, por exemplo, a utilização no site para responder as primeiras
            dúvidas de um potencial cliente ou para encaminhar as primeiras informações sobre a atuação do escritório. Ou
            ainda, como uma solução para coletar dados, informações ou documentos.”
          </p>
          <p>
            O texto cita o site como exemplo, mas a regra trata do uso do chatbot, não do canal. O próprio provimento
            inclui os aplicativos de mensagens entre os meios de contato do escritório (art. 4º, § 3º). Em resumo: o robô
            pode receber, organizar e encaminhar. Quem orienta, decide e assina é você.
          </p>
          <Table
            caption="O que o chatbot do escritório pode e não pode fazer"
            head={["Tarefa", "Pode?", "Base"]}
            rows={[
              ["Responder às primeiras dúvidas e explicar como o escritório atua", "Sim", "Provimento 205/2021, Anexo Único"],
              ["Coletar dados, fatos, datas e documentos", "Sim", "Provimento 205/2021, Anexo Único"],
              ["Pedir o melhor dia para a consulta", "Sim", "Facilita a comunicação"],
              ["Dizer se a pessoa tem direito ou qual será o resultado", "Não", "Consultoria jurídica é atividade privativa da advocacia (Lei 8.906/1994, art. 1º, II), e a promessa de resultado é vedada (Provimento 205/2021, art. 6º)"],
              ["Usar honorários, consulta gratuita ou desconto para atrair clientes", "Não", "Provimento 205/2021, art. 3º, I"],
              ["Mandar mensagens em massa para quem não pediu", "Não", "Mala direta é vedada (Provimento 205/2021, Anexo Único)"],
              ["Aceitar ou recusar o caso", "Não", "O poder decisório é do profissional"],
            ]}
          />
        </>
      ),
    },
    {
      id: "o-que-o-robo-faz",
      title: "O que o robô faz e o que fica com você",
      content: (
        <>
          <p>
            O cliente já está no WhatsApp: o app aparece em 99% dos smartphones do país e 90% dos usuários dizem que falam
            com empresas por ele, segundo o Panorama Mobile Time/Opinion Box de fevereiro de 2025. O problema é a hora:
            quem foi demitido, recebeu uma intimação ou teve o benefício negado escreve à noite e no fim de semana.
          </p>
          <Table
            caption="Como dividir o primeiro atendimento entre o robô e o advogado"
            head={["Etapa", "Robô", "Você"]}
            rows={[
              ["Primeira resposta", "Em segundos, a qualquer hora", "Nada"],
              ["Triagem", "Descobre a área, o que aconteceu e as datas principais", "Lê o resumo"],
              ["Documentos", "Diz o que separar para aquele tipo de caso e recebe as fotos", "Confere antes da consulta"],
              ["Consulta", "Pergunta o melhor dia e período", "Confirma o horário"],
              ["Valor da consulta", "Responde só o que você escreveu nas instruções", "Combina os honorários"],
              ["Andamento de processo", "Diz que você vai responder, ou consulta o seu sistema se você conectar um", "Atualiza o cliente"],
              ["Urgências (prisão, audiência, prazo correndo)", "Chama você na hora", "Assume a conversa"],
            ]}
          />
        </>
      ),
    },
    {
      id: "triagem",
      title: "As perguntas de triagem por área",
      content: (
        <>
          <ul>
            <li><strong>Trabalhista:</strong> quando entrou e quando saiu, como foi a saída (pedido de demissão, dispensa ou justa causa), se tinha carteira assinada e o que deixou de receber.</li>
            <li><strong>Família:</strong> o assunto (divórcio, pensão, guarda, inventário), se há filhos menores e se já existe acordo ou processo.</li>
            <li><strong>Previdenciário:</strong> qual benefício, se já pediu ao INSS, se foi negado e em que data.</li>
            <li><strong>Consumidor:</strong> qual empresa, o que aconteceu, quando, se tem protocolo e qual o valor envolvido.</li>
            <li><strong>Qualquer área:</strong> se já existe processo, número dele e se há audiência ou prazo marcado.</li>
          </ul>
          <p>
            O robô faz uma ou duas perguntas por vez, como numa conversa, e nunca como formulário. Ele entende áudio, que
            é como muita gente prefere contar o caso, e lê a foto de um documento.
          </p>
        </>
      ),
    },
    {
      id: "exemplo",
      title: "Exemplo: uma dúvida trabalhista às 22h",
      content: (
        <>
          <Conversa
            label="Exemplo de conversa com um escritório de advocacia"
            lines={[
              { who: "Carlos", text: "Boa noite, fui demitido semana passada e não pagaram a rescisão. Vocês atendem esse tipo de caso?" },
              { who: "Souza Advocacia", ai: true, text: "Boa noite, Carlos! Atendemos, sim, na área trabalhista. Para a Dra. Ana avaliar, me conta: em que dia foi a demissão e quanto tempo você trabalhou na empresa?" },
              { who: "Carlos", text: "Dia 15. Trabalhei 3 anos. Tenho direito à multa?" },
              { who: "Souza Advocacia", ai: true, text: "Quem pode dizer o que vale no seu caso é a Dra. Ana, na consulta, depois de ver os documentos. Para adiantar, separe a carteira de trabalho, os últimos contracheques, o termo de rescisão, se recebeu, e as mensagens sobre a demissão. Pode mandar as fotos por aqui." },
              { who: "Carlos", text: "Ok. Tem horário essa semana?" },
              { who: "Souza Advocacia", ai: true, text: "A Dra. Ana atende no escritório ou por vídeo. Qual período é melhor para você, manhã ou tarde? Ela confirma o horário amanhã cedo por aqui." },
            ]}
          />
          <p>
            A advogada recebe no WhatsApp um aviso com o nome, a área, as datas e o período preferido. O robô não disse
            se o Carlos tem direito, não falou em valores e não prometeu nada.
          </p>
        </>
      ),
    },
    {
      id: "como-montar",
      title: "Como montar o chatbot do escritório no WhatsApp, grátis",
      content: (
        <>
          <Steps>
            <li>Crie uma conta grátis no Wapnex e conecte o número do escritório lendo o QR code, como no WhatsApp Web. Não precisa de chave de API da Meta.</li>
            <li>Em <Path>Knowledge Base</Path> (base de conhecimento), escreva as áreas em que você atua, a cidade, o horário, o endereço, como funciona a primeira consulta e a lista de documentos de cada tipo de caso.</li>
            <li>Cole as instruções abaixo no <Path>System prompt</Path> do agente, com o nome do escritório e do advogado.</li>
            <li>No cartão <Path>Human Intervention</Path>, descreva quando chamar uma pessoa (urgências, cliente irritado, pedido para falar com o advogado) e informe o WhatsApp que recebe o aviso. Nessa conversa o robô para de responder até você ligá-lo de novo.</li>
            <li>Ligue <Path>Reply to voice messages</Path> e <Path>Read photos</Path> para o robô entender áudios e fotos de documentos.</li>
            <li>Teste com o seu próprio celular, como se fosse um cliente, antes de divulgar o número.</li>
          </Steps>
          <Copiar title="Instruções do chatbot do escritório">
            {`Você é o assistente de WhatsApp do escritório [Nome do escritório], em [cidade], que atua em [áreas].
Seu papel é receber quem entra em contato, entender o assunto e organizar as informações para [Dr(a). Nome]. Você não é advogado.
Nunca dê opinião jurídica, nunca diga se a pessoa tem ou não direito, nunca estime prazos, valores ou chances de ganhar e nunca prometa resultado. Se perguntarem, diga com educação que isso é avaliado na consulta.
Faça uma ou duas perguntas por vez para entender a área, o que aconteceu, as datas principais e se já existe processo.
Depois, diga quais documentos separar para esse tipo de caso, usando a lista da base de conhecimento, e pergunte o melhor dia e período para a consulta.
Não use honorários, descontos ou consulta gratuita para convencer ninguém. Se perguntarem o valor da consulta, responda apenas: "[o que o escritório decidir informar]".
Nunca peça senhas, inclusive do gov.br, nem documentos além dos necessários para a consulta.
Se a pessoa estiver presa, tiver audiência ou prazo nos próximos dias, ou pedir para falar com o advogado, chame uma pessoa da equipe.`}
          </Copiar>
          <TesteGratis>
            Responda o próximo cliente em segundos, mesmo às 22h, e receba o caso já organizado. O Wapnex é 100% grátis,
            sem chave de API da Meta e sem limite de respostas.
          </TesteGratis>
        </>
      ),
    },
    {
      id: "modelos",
      title: "Modelos de mensagem para o WhatsApp do escritório",
      content: (
        <>
          <p>
            A saudação e a resposta sobre processos vão nas instruções do robô. A regra de follow-up vai na página{" "}
            <Path>Follow-ups</Path> do Wapnex e só fala com quem já conversou com o escritório naquele chat, nunca com
            listas compradas.
          </p>
          <Copiar title="Mensagem de saudação para clientes">
            {`Comece toda conversa nova com: "Olá, [nome]! Você falou com o escritório [Nome do escritório]. Sou o assistente virtual e vou organizar o seu atendimento com [Dr(a). Nome]. Me conta, em poucas palavras, o que aconteceu? Pode mandar áudio, se preferir."`}
          </Copiar>
          <Copiar title="Resposta para quem pergunta pelo andamento do processo">
            {`Se um cliente perguntar sobre o andamento do processo, peça o nome completo e o número do processo, diga que [Dr(a). Nome] vai responder pessoalmente até [prazo, por exemplo: o fim do próximo dia útil] e chame uma pessoa da equipe. Nunca invente uma fase, uma data ou uma decisão.`}
          </Copiar>
          <Copiar title="Regra de follow-up para quem não mandou os documentos">
            {`Se a pessoa pediu uma consulta, recebeu a lista de documentos e não respondeu em 2 dias, mande uma única mensagem curta perguntando se conseguiu separar os documentos e se ainda quer a consulta.
Nunca mande mais de uma mensagem, nunca fale de valores ou descontos e não escreva de novo para quem disse que não tem interesse.`}
          </Copiar>
        </>
      ),
    },
    {
      id: "sigilo",
      title: "Sigilo e LGPD no atendimento pelo WhatsApp",
      content: (
        <>
          <p>
            Muito do que o cliente conta ao escritório é sensível. Em casos de família e previdenciários chegam laudos
            médicos, e a LGPD trata dados de saúde como dados pessoais sensíveis (Lei 13.709/2018, art. 5º, II).
          </p>
          <ul>
            <li>Peça só o necessário para a consulta. O resto pode esperar a reunião.</li>
            <li>Diga na saudação para que as informações serão usadas: a análise do caso pelo escritório.</li>
            <li>Nunca peça senha de nada. Em casos previdenciários, é comum o cliente oferecer a senha do gov.br.</li>
            <li>Leia as conversas no painel do Wapnex e assuma o atendimento quando quiser.</li>
          </ul>
          <Note title="Na dúvida, pergunte à sua seccional.">
            As regras de publicidade valem para todo o país, mas a interpretação de cada caso concreto cabe ao Tribunal de
            Ética e Disciplina da sua seccional da OAB.
          </Note>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Advogado pode usar chatbot no WhatsApp?",
      a: "Sim. O Provimento 205/2021 da OAB permite o chatbot para facilitar a comunicação, responder às primeiras dúvidas de um potencial cliente e coletar dados, informações e documentos. Ele não pode substituir o advogado na orientação jurídica nem nas decisões.",
    },
    {
      q: "O chatbot pode informar o valor dos honorários?",
      a: "O provimento proíbe usar valores de honorários, gratuidade ou descontos como forma de captar clientes. O robô responde só o que você escrever nas instruções, e muitos escritórios preferem tratar valores na consulta.",
    },
    {
      q: "O robô pode dizer se o cliente tem direito?",
      a: "Não. Consultoria jurídica é atividade privativa da advocacia, e a promessa de resultado é vedada. O robô organiza o caso e diz que a avaliação é feita pelo advogado na consulta.",
    },
    {
      q: "Posso mandar mensagem automática para quem não respondeu?",
      a: "Para quem já conversou com o escritório, uma mensagem curta de acompanhamento é razoável. Mandar mensagens em massa para quem não pediu é mala direta, que o provimento proíbe.",
    },
    {
      q: "O chatbot entende áudio e foto de documento?",
      a: "Sim. O Wapnex transcreve áudios de até cinco minutos e lê fotos, como a de um termo de rescisão ou de uma carta do INSS, e responde por escrito.",
    },
    {
      q: "Funciona no WhatsApp Business do escritório?",
      a: "Sim. Funciona no WhatsApp e no WhatsApp Business. Você mantém o número e as conversas, e o Wapnex entra como aparelho conectado.",
    },
    {
      q: "Quanto custa um chatbot de WhatsApp para advogados?",
      a: "Com o Wapnex, nada. É 100% grátis, sem teste, sem plano pago, sem chave de API da Meta e sem limite de respostas.",
    },
  ],
  sources: [
    { title: "OAB, Conselho Federal: Provimento 205/2021 (publicidade e marketing jurídico)", url: "https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021" },
    { title: "Lei 8.906/1994, Estatuto da Advocacia e da OAB (art. 1º)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8906.htm" },
    { title: "Lei 13.709/2018, Lei Geral de Proteção de Dados (art. 5º)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" },
    { title: "Panorama Mobile Time/Opinion Box: Assistentes de IA e mensageria no Brasil (fevereiro de 2025)", url: "https://pesquisas.mobiletime.com.br/download/35729/" },
  ],
};
