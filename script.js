const API_URL = 'http://localhost:3000/livros';


async function  listar() { 
    const res = await fetch(API_URL);
    const livros = await res.json();

    const tabela = document.getElementById('tabelaLivros');
    tabela.innerHTML = "";

    livros.forEach(livro=> {
        tabela.innerHTML +=`
            <tr>
                <td>${livro.id}</td>
                <td>${livro.titulo}</td>
                <td>${livro.autor}</td>
                <td>${livro.anoPublicacao}</td>
                <td>${livro.disponivel}</td>
                 <td>
                    <button onclick="abrirEditar(${livro.id},'${livro.titulo}','${livro.autor}','${livro.anoPublicacao}','${livro.disponivel}')">Editar</button>
                    <button onclick="deletar(${livro.id})">Excluir</button>
                </td>



            </tr>
        
        `
        
    });
    }
    listar();  
    async function criar() {
        const titulo = document.getElementById("tituloAdd").value;
        const autor = document.getElementById("autorAdd").value;
        const anoPublicacao= document.getElementById("anoPublicacaoAdd").value;
        const disponivel= document.getElementById("disponivelAdd").value;

        await fetch(API_URL,{
            method: "POST" ,
            headers:{"Content-type": "application/json"},
            body:JSON.stringify({titulo,autor,anoPublicacao,disponivel})
        });
        fecharModal("modalAdicionar");
        listar();
    }
    function abrirModalAdicionar(){
        document.getElementById("modalAdicionar").style.display="flex";
    
    }
    function fecharModal(id){
        document.getElementById(id).style.display ="none" ;
        
    }
   
    function abrirEditar(id,titulo,autor,anoPublicacao,disponivel) {

        document.getElementById("idEdit").value = id;
        document.getElementById("tituloEdit").value = titulo;
        document.getElementById("autorEdit").value = autor;
        document.getElementById("anoPublicacaoEdit").value = anoPublicacao;
        document.getElementById("disponivelEdit").value = disponivel;
    
    
        document.getElementById("modalEditar").style.display = "flex";
        
    
        
    }

    async function atualizar() {

        
        const id = document.getElementById("idEdit").value;
        const titulo = document.getElementById("tituloEdit").value;
        const autor = document.getElementById("autorEdit").value;
        const anoPublicacao = document.getElementById("anoPublicacaoEdit").value;
        const disponivel = document.getElementById("disponivelEdit").value;

        await fetch(`${API_URL}/${id}`,{
            method:"PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({titulo,autor,anoPublicacao,disponivel})
        });
        fecharModal("modalEditar");
        listar();
        
    }

    listar();


    async function deletar(id) {
        if (!confirm("Deseja excluir este livro?")) return;
        await fetch(`${API_URL}/${id}`,{
            method: "DELETE"
    });
        
    listar();}
    
    
