const estados = {
  1: "Pendente",
  2: "Em Análise",
  3: "Resolvido"
}

const usuario = JSON.parse(localStorage.getItem("usuario"))
const lista = document.getElementById("lista")

function criarDenuncia() {
  const descricao = document.getElementById("descricao").value
  const imagemInput = document.getElementById("imagem")

  if (!descricao) return alert("Descrição obrigatória")

  const reader = new FileReader()
  reader.onload = () => {
    const denuncias = JSON.parse(localStorage.getItem("denuncias")) || []
    denuncias.push({
      descricao,
      autor: usuario.nome,
      estado: 1,
      imagem: reader.result
    })
    localStorage.setItem("denuncias", JSON.stringify(denuncias))
    listar()
  }

  if (imagemInput.files[0]) {
    reader.readAsDataURL(imagemInput.files[0])
  } else {
    reader.onload()
  }
}

function listar() {
  if (!lista) return
  lista.innerHTML = ""

  const denuncias = JSON.parse(localStorage.getItem("denuncias")) || []

  denuncias.forEach((d, i) => {
    const li = document.createElement("li")

    li.innerHTML = `
      <strong>${d.descricao}</strong><br>
      Autor: ${d.autor}<br>
      Estado: <span class="status-${d.estado}">
        ${estados[d.estado]}
      </span>
    `

    if (d.imagem) {
      const img = document.createElement("img")
      img.src = d.imagem
      li.appendChild(img)
    }

    if (usuario.tipo === "gestor") {
      const select = document.createElement("select")
      select.innerHTML = `
        <option value="1">Pendente</option>
        <option value="2">Em Análise</option>
        <option value="3">Resolvido</option>
      `
      select.value = d.estado
      select.onchange = () => {
        denuncias[i].estado = Number(select.value)
        localStorage.setItem("denuncias", JSON.stringify(denuncias))
        listar()
      }
      li.appendChild(select)
    }

    lista.appendChild(li)
  })
}

listar()