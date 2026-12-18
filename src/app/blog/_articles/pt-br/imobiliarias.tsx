import { CopyText } from "../../copy-text";

export const imobiliarias = [
  {
    id: "pacote",
    title: "Como responder “quanto fica o pacote do aluguel?”",
    content: (
      <>
        <p>
          Quando alguém pergunta pelo pacote no WhatsApp, comece discriminando o que a imobiliária
          informou no anúncio. Aluguel, condomínio e IPTU podem aparecer na mesma tela com períodos de
          cobrança diferentes. O chatbot precisa saber a que período cada valor se refere antes de somar.
        </p>
        <p>
          Use esta ficha fictícia de um apartamento em Campinas para testar o Wapnex. A imobiliária
          informou o valor da parcela de IPTU e os meses em que ela aparece na cobrança.
        </p>
        <table>
          <caption>Ficha do imóvel CP-42 para atendimento de locação</caption>
          <thead><tr><th scope="col">Item</th><th scope="col">Valor informado</th><th scope="col">Período</th></tr></thead>
          <tbody>
            <tr><th scope="row">Aluguel</th><td>R$ 1.850</td><td>Por mês</td></tr>
            <tr><th scope="row">Condomínio</th><td>R$ 420</td><td>Valor do último mês</td></tr>
            <tr><th scope="row">IPTU</th><td>R$ 95</td><td>Por parcela, de fevereiro a novembro</td></tr>
          </tbody>
        </table>
        <p>
          Nos meses com parcela, os três itens somam R$ 2.365. Nos outros dois meses, usando o mesmo
          valor de condomínio, o total cai para R$ 2.270. Água e energia são cobradas à parte neste
          exemplo. O corretor deve conferir os encargos atualizados e explicar qualquer outra despesa
          antes da proposta.
        </p>
      </>
    ),
  },
  {
    id: "conversa",
    title: "Como saber se o imóvel cabe no orçamento da pessoa?",
    content: (
      <>
        <blockquote>
          <p><strong>Interessada</strong> — Vi o CP-42. Procuro até R$ 2.300 com tudo. Posso visitar no sábado?</p>
          <p><strong>Assistente</strong> — Você quer incluir só aluguel, condomínio e IPTU nesse limite ou também as contas de consumo?</p>
          <p><strong>Interessada</strong> — As contas eu pago por fora. Preciso mudar em abril.</p>
          <p><strong>Assistente</strong> — Em abril, pela ficha do CP-42, os três itens ficam em torno de R$ 2.365. São R$ 65 acima do seu limite. Quer que o corretor procure outras opções na mesma região para sábado?</p>
          <p><strong>Interessada</strong> — Sim, de preferência com uma vaga e perto do Taquaral. Sábado de manhã é melhor.</p>
        </blockquote>
        <p>
          Agora o corretor sabe o que verificar antes de oferecer uma visita. A preferência por uma vaga
          apareceu no fim da conversa. Ela deve constar no resumo junto com o limite mensal e a data de
          mudança.
        </p>
      </>
    ),
  },
  {
    id: "prompt",
    title: "Como criar um chatbot para imobiliária no WhatsApp?",
    content: (
      <>
        <p>
          Cadastre no Wapnex uma ficha por referência. Informe a data da atualização, o bairro, as
          despesas conhecidas, o que está incluído e o canal de contato do corretor. Conecte o número da
          imobiliária pelo código QR e substitua os campos do modelo.
        </p>
        <CopyText lang="pt-br">{`Você é o assistente virtual da [imobiliária]. Peça o código do imóvel se ele ainda não apareceu na conversa. Para locação, mostre cada valor com o período de cobrança. Se faltar a periodicidade, deixe a soma em aberto e oriente a falar com [corretor].

Pergunte o que entra no orçamento e quando a pessoa pretende se mudar. Se ela quiser outras opções, anote região e características essenciais. Para visita, pergunte o dia e o período preferidos.

Resuma o pedido na conversa. Não solicite CPF, comprovantes ou dados bancários. A equipe confere a ficha, verifica a disponibilidade e confirma a visita.`}</CopyText>
      </>
    ),
  },
  {
    id: "teste",
    title: "E se o anúncio só disser “IPTU de R$ 950”?",
    content: (
      <>
        <p>
          Retire o período da ficha de teste e envie essa pergunta ao chatbot. Sem saber se o valor é
          anual, mensal ou referente a uma parcela, a resposta deve indicar quais custos estão claros e
          deixar o IPTU para o corretor verificar.
        </p>
        <CopyText lang="pt-br">{`O aluguel e o condomínio informados somam R$ 2.270 por mês. A ficha ainda não indica o período dos R$ 950 de IPTU. O corretor precisa confirmar como esse valor entra na cobrança antes de passar o total.`}</CopyText>
      </>
    ),
  },
];
