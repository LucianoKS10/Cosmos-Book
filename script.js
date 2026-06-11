// ================================
// BOTÕES COMPRAR
// ================================

const botoesComprar = document.querySelectorAll(".btn-comprar");

botoesComprar.forEach((botao) => {

    botao.addEventListener("click", () => {

        alert("Livro adicionado ao carrinho!");

    });

});

// ================================
// MENSAGEM DE BOAS-VINDAS
// ================================

window.addEventListener("load", () => {

    console.log("Bem-vindo ao Cosmos Books!");

});

// ==========================
// PESQUISA DE LIVROS
// ==========================

const campoBusca = document.querySelector(".search-box input");
const sugestoes = document.getElementById("sugestoes");
const livros = document.querySelectorAll(".livro-card");

campoBusca.addEventListener("input", () => {

    const texto = campoBusca.value.toLowerCase();

    sugestoes.innerHTML = "";

    if (texto === "") return;

    livros.forEach((livro) => {

        const titulo = livro.querySelector(".titulo-livro").textContent;

        if (titulo.toLowerCase().includes(texto)) {

            const item = document.createElement("div");

            item.classList.add("sugestao");

            item.textContent = titulo;

            item.addEventListener("click", () => {

                livro.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                livro.classList.add("livro-destaque");

                setTimeout(() => {
                    livro.classList.remove("livro-destaque");
                }, 15000);

                sugestoes.innerHTML = "";
                campoBusca.value = titulo;
            });

            sugestoes.appendChild(item);
        }

    });

});

// ================================
// FILTRO DE CATEGORIAS
// ================================

const categorias = document.querySelectorAll(".categorias-lista span");

categorias.forEach((categoria) => {

    categoria.addEventListener("click", () => {

        const categoriaSelecionada =
            categoria.dataset.categoria;

        livros.forEach((livro) => {

            const categoriaLivro =
                livro.dataset.categoria;

            if (
                categoriaSelecionada === "todos" ||
                categoriaLivro === categoriaSelecionada
            ) {
                livro.style.display = "block";
            } else {
                livro.style.display = "none";
            }

        });

    });

});

// ================================
// LIVROS EM DESTAQUE
// ================================

const cardsDestaque = document.querySelectorAll(".card");

cardsDestaque.forEach((card) => {

    card.addEventListener("click", () => {

        const destaqueSelecionado =
            card.dataset.destaque;

        livros.forEach((livro) => {

            const destaqueLivro =
                livro.dataset.destaque;

            if (
                destaqueLivro === destaqueSelecionado
            ) {
                livro.style.display = "block";
            } else {
                livro.style.display = "none";
            }

        });

        document.querySelector(".loja")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});