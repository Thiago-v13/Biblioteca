const API_URL = 'http://localhost:3000/usuarios';


async function  listar() { 
    const res = await fetch(API_URL);
    const usuarios = await res.json();

    const tabela = document.getElementById('tabelaUsuario');
    tabela.innerHTML = "";

    usuarios.forEach(usuario=> {
        tabela.innerHTML +=`
            <tr>
                <td>${usuario.id}</td>
                <td>${usuario.email}</td>
                <td>${usuario.senha}</td>
               
                 <td>
                    <button onclick="abrirEditar(${usuario.id},'${usuario.email}','${usuario.senha}',)">Editar</button>
                    <button onclick="deletar(${usuario.id})">Excluir</button>
                </td>



            </tr>
        
        `
        
    });
    }
    listar();  
    async function criar() {
        const email = document.getElementById("emailAdd").value;
        const senha = document.getElementById("senhaAdd").value;
       

        await fetch(API_URL,{
            method: "POST" ,
            headers:{"Content-type": "application/json"},
            body:JSON.stringify({email,senha})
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
   
    function abrirEditar(id,email,senha) {

        document.getElementById("idEdit").value = id;
        document.getElementById("emailEdit").value = email;
        document.getElementById("senhaEdit").value = senha;

        document.getElementById("modalEditar").style.display = "flex";
        
    }

    async function atualizar() {
        const id = document.getElementById("idEdit").value;
        const email= document.getElementById("emailEdit").value;
        const senha = document.getElementById("senhaEdit").value;
  

        await fetch(`${API_URL}/${id}`,{
            method:"PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email,senha})
        });
        fecharModal("modalEditar");
        listar();
        
    }

    listar();


    async function deletar(id) {
        if (!confirm("Deseja excluir este usuario?")) return;
        await fetch(`${API_URL}/${id}`,{
            method: "DELETE"
    });
        
    listar();}
    
    
