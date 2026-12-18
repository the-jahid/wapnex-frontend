import { CopyText } from "../../copy-text";

export const roupas = [
  {
    id: "medidas",
    title: "Como responder “uso M, será que serve?” no WhatsApp?",
    content: (
      <>
        <p>
          Comece pelo modelo. Uma camiseta básica e uma oversized podem ter a mesma letra na etiqueta e
          larguras bem diferentes. Se a cliente veio de um story, peça o nome ou a referência da peça que
          apareceu no vídeo. Use esse código para encontrar a tabela certa no cadastro do Wapnex.
        </p>
        <p>
          Uma boa comparação começa com uma peça que a cliente já usa. Na loja deste exemplo, a equipe
          mede a camiseta aberta sobre uma superfície plana, de uma costura lateral à outra, na altura
          das axilas. O comprimento vai do alto do ombro até a barra.
        </p>
        <table>
          <caption>Medidas fictícias da camiseta Sol, referência SL-10, sem esticar o tecido</caption>
          <thead><tr><th scope="col">Tamanho</th><th scope="col">Largura</th><th scope="col">Comprimento</th></tr></thead>
          <tbody>
            <tr><th scope="row">P</th><td>48 cm</td><td>63 cm</td></tr>
            <tr><th scope="row">M</th><td>51 cm</td><td>65 cm</td></tr>
            <tr><th scope="row">G</th><td>54 cm</td><td>67 cm</td></tr>
          </tbody>
        </table>
        <p>
          Deixe claro no cadastro que a largura corresponde a um lado da camiseta aberta. Se a cliente
          mandar a circunferência do busto, explique o método da tabela antes de comparar os números.
        </p>
      </>
    ),
  },
  {
    id: "conversa",
    title: "Como ajudar a escolher entre dois tamanhos?",
    content: (
      <>
        <blockquote>
          <p><strong>Cliente</strong> — Vi a Sol verde no Instagram. Uso M, mas queria ela mais soltinha. Tem?</p>
          <p><strong>Assistente</strong> — Posso te ajudar a comparar os tamanhos da Sol. Você consegue medir uma camiseta que gosta de usar, de uma axila à outra, com ela aberta sobre a mesa?</p>
          <p><strong>Cliente</strong> — A minha tem 52 cm de largura e 64 de comprimento. Só queria um pouco mais de folga.</p>
          <p><strong>Assistente</strong> — A Sol M tem 51 cm de largura, 1 cm a menos que a sua. A G tem 54 cm, então fica 2 cm mais larga na mesa e 3 cm mais comprida. Quer que a equipe confira a verde no G?</p>
        </blockquote>
        <p>
          O comprimento pode mudar a escolha. Se a cliente disser que usa a camiseta por fora da calça e
          prefere a barra mais curta, a vendedora pode procurar outro modelo com largura parecida e
          comprimento menor.
        </p>
      </>
    ),
  },
  {
    id: "instrucoes",
    title: "O que cadastrar no chatbot da loja de roupas?",
    content: (
      <>
        <p>
          No Wapnex, inclua a referência, a composição, as cores do catálogo e a tabela de cada modelo.
          Adicione o link da página do produto e o canal da loja para trocas. Conecte o WhatsApp da loja
          pelo código QR e teste a resposta com uma peça que você tem em mãos.
        </p>
        <CopyText lang="pt-br">{`Você é o assistente virtual da [loja]. Pergunte qual é a referência da peça e o caimento desejado. Use apenas a tabela desse modelo. Explique como a loja tirou as medidas antes de comparar.

Se a pessoa estiver entre dois tamanhos, mostre a diferença em centímetros na largura e no comprimento. Se faltar uma medida, pergunte ou chame a equipe pelo [canal de atendimento]. Não garanta o caimento.

Confirme modelo, cor e tamanho de interesse na conversa. A equipe verifica o estoque e autoriza a reserva. Para trocas, compartilhe [página da loja].`}</CopyText>
      </>
    ),
  },
  {
    id: "estoque",
    title: "O que responder quando a cor aparece no catálogo?",
    content: (
      <>
        <p>
          A presença de uma cor no catálogo indica que ela faz parte da coleção. Para saber se existe uma
          unidade verde no tamanho G na loja do centro, alguém precisa consultar o estoque daquela
          unidade.
        </p>
        <p>
          Teste a frase “Então separa duas pra mim, uma verde e uma preta”. O resumo deve mostrar duas
          peças, perguntar se as duas são G e deixar a reserva em aberto. Depois de conferir a arara, a
          vendedora pode assumir a conversa no Wapnex.
        </p>
      </>
    ),
  },
];
