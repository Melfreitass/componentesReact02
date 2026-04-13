import AgrupamentoSlancioso from "./components/AgrupamentoSlencioso.jsx"
import BasicoBemFeito from "./components/BasicoBemFeito.jsx"
import BotaoCorporativoPadrao from "./components/BotaoCorporativoPadrao.jsx"
import BotaoPolivalente from "./components/BotaoPolivalente.jsx"
import CloneRelativo from "./components/CloneRelativo.jsx"
import DisjuntorBooleanoMestre from "./components/DisjuntorBooleanoMestre.jsx"
import EstilizacaoDinamicaPelaVeia from "./components/EstilizacaoDinamicaPelaVeia.jsx"
import GeradorCrachaIndustriais from "./components/GeradorCrachaIndustriais.jsx"
import GuardaCostas from "./components/GuardaCostas.jsx"
import RegexDinamico from "./components/RegexDinâmico.jsx"

export default function App() {
   const visitantes = [
        {
            id: 1,
            nome: 'Priscila',
            nivelDeAcesso: 'Internacional',
        },
        {
            id: 2,
            nome: 'Ricardo',
            nivelDeAcesso: 'Internacional',
        },
    ];

    const textoBotao = 'BOTAO';

    return (
      <>
      <BotaoCorporativoPadrao></BotaoCorporativoPadrao>
      <AgrupamentoSlancioso></AgrupamentoSlancioso>
      <BotaoPolivalente textoBotao={textoBotao}></BotaoPolivalente>

      <section>
                {visitantes.map((visitante) => (
                    <GeradorCrachaIndustriais
                        key={visitante.id}
                        nome={visitante.nome}
                        nivelDeAcesso={visitante.nivelDeAcesso}></GeradorCrachaIndustriais>
                ))}
            </section>

      <EstilizacaoDinamicaPelaVeia mensagem="Cuidado ⚠️" corAlerta="yellow" />

      <BasicoBemFeito></BasicoBemFeito>
      <DisjuntorBooleanoMestre></DisjuntorBooleanoMestre>
      <CloneRelativo></CloneRelativo>
      <GuardaCostas></GuardaCostas>
      <RegexDinamico></RegexDinamico>
      </>
    )
}