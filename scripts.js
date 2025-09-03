const campos = ["nome", "email", "cep", "logradouro", "bairro", "cidade", "estado", "numero"];
campos.forEach(campo => {
    const valor = localStorage.getItem(campo);
    if (valor) {
        document.getElementById(campo).value = valor;
    }
});

campos.forEach(campo => {
    document.getElementById(campo).addEventListener("input", (e) => {
        localStorage.setItem(campo, e.target.value);
    });
});     

document.getElementById("cep").addEventListener("blur", (evento)=>{
    const elemento = evento.target;
    const cepInformado = elemento.value;    


    if(!(cepInformado.length === 8))
        return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`) 
        .then(resposta => resposta.json())
        .then(data => { 

            if(!data.erro){
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;

            }else{ 
                alert("CEP não encontrado!")
            }

        })
        .catch(erro => console.error("Erro ao buscar o CEP:"));

})