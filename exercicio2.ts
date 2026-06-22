type Sucesso = { tipo: "sucesso"; dados: string[] };
type Erro = { tipo: "erro"; mensagem: string };
type Resultado = Sucesso | Erro;

function exibirResultado(r: Resultado): void {
  if (r.tipo === "sucesso") {
    console.log("Dados:", r.dados);
  } else {
    console.log("Erro:", r.mensagem);
  }
}

exibirResultado({ tipo: "sucesso", dados: ["Item 1", "Item 2"] });
exibirResultado({ tipo: "erro", mensagem: "Falha ao carregar dados" });
