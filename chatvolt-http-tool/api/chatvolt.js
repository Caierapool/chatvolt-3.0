export default function handler(req, res) {
    const atendimentoInicio = 8;  // 08:00
    const atendimentoFim = 18;    // 18:00

    const agora = new Date();
    const dia = agora.getDay(); // 0 = domingo, 6 = sábado
    const hora = agora.getHours();

    const { cliente } = req.body || {};

    let resposta;

    if (dia === 0 || dia === 6 || hora < atendimentoInicio || hora >= atendimentoFim) {
        resposta = `Olá ${cliente || "cliente"}, estou respondendo automaticamente fora do horário de atendimento.`;
    } else {
        resposta = "Um atendente humano irá te responder em breve.";
    }

    res.status(200).json({ text: resposta });
}
