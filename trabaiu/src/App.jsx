import { useState } from "react";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [cidade, setCidade] = useState("");

  // Função de normalização opcional
  const normalizar = (texto) => {
    if (!texto) return "";
    const t = texto.trim().replace(/\s+/g, " ");
    return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
  };

  // Saída combinada formatada
  const saida = `${nome ? normalizar(nome) : " "} | ${sobrenome ? normalizar(sobrenome) : " "} | ${
    cidade ? normalizar(cidade) : " "
  }`;

  // Função de limpeza
  const limpar = () => {
    setNome("");
    setSobrenome("");
    setCidade("");
  };

  return (
    <div className="container">
      <h1>3 Strings → 1 Campo de Saída</h1>

      <div className="inputs">
        <label>
          Nome:
          <input
            type="text"
            placeholder="Digite o nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>

        <label>
          Sobrenome:
          <input
            type="text"
            placeholder="Digite o sobrenome"
            value={sobrenome}
            onChange={(e) => setSobrenome(e.target.value)}
          />
        </label>

        <label>
          Cidade:
          <input
            type="text"
            placeholder="Digite a cidade"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
          />
        </label>
      </div>

      <div className="saida">
        <label>Campo de Saída (somente leitura):</label>
        <input type="text" value={saida} readOnly />
      </div>

      <button onClick={limpar}>Limpar</button>
    </div>
  );
}

export default App;
