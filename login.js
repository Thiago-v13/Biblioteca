async function  efetuarLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert("Preencha todos os campos!");
        return;
    }
    try {
        const response = await fetch('http://localhost:3000/autenticacao/login',
        {
            method:'POST',
            headers:{ 'Content-Type': 'application/json'},
            body: JSON.stringify({email,password})
        }
        );
        const data = await response.json();
        if (data.success) {
            localStorage.setItem('usuario_logado', 'true');
            window.location.href= 'index.html';
    
        }else{
            alert(data.message);
        } 
    }catch (error){
            console.error("Erro ao conectar com a API:", error);
            alert("Erro ao conectar com o servidor.");
        }
    }
    
