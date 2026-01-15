function login() {
  const nome = document.getElementById("nome").value
  const tipo = document.getElementById("tipo").value

  if (!nome) {
    alert("Insira o nome")
    return
  }

  localStorage.setItem("usuario", JSON.stringify({ nome, tipo }))

  if (tipo === "cidadao") location.href = "cidadao.html"
  if (tipo === "parceiro") location.href = "parceiro.html"
  if (tipo === "gestor") location.href = "gestor.html"
}