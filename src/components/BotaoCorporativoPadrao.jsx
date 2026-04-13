import styles from "./BotaoCorporativoPadrao.module.css";

export default function BotaoComporativoPadrao() {
  return (
    <main>
      <button className={styles.botao}>
        <p className={styles.botaoTexto}>Confirmar Cadastro</p>
      </button>
    </main>
  );
}