funcionarios = [];

function cadastrarFuncionario(){
   
    let nome = document.getElementById("nome").value
    let idade = Number(document.getElementById("idade").value)
    let salario = Number(document.getElementById("salario").value)
    let area = document.getElementById("area").value
    let ativo = document.getElementById("ativo").checked

    funcionarios.push({
        nome:nome,
        idade:idade,
        salario:salario,
        area:area,
        ativo:ativo
   });

   // limpa os inputs após o cadastro
     document.getElementById("nome").value = "";
     document.getElementById("idade").value = "";
     document.getElementById("salario").value = "";
     document.getElementById("area").value = "";
     document.getElementById("ativo").checked = false;


}

function listarTodos(){
    let texto = '';

   let func = funcionarios.forEach((user, index) => {
        texto += `Funcionário ${index + 1}: \n`;
         // adiciona o número do funcionário (começando em 1)

        texto += ` Nome: ${user.nome}\n`;

        texto += `Idade: ${user.idade}\n`;

        texto += `Salário R$ ${user.salario}\n`;
        
        texto += `Area  ${user.area}\n`;

        if(user.ativo === true){
            texto += "Ativo\n";
        }else{
            texto += "Desativado\n"
        }
        texto += "------------------------------ \n"
    });

    resultado.textContent = texto
    resultado.style.display = "block"; // 👈 AGORA APARECE


    // let resultado = document.getElementById("resultado")
    // resultado.innerText = JSON.stringify(funcionarios, null, 2);
}

function listarAtivos(){
    let text = ''

    funcionarios.forEach((user)=>{
        if(user.ativo === true){
            text += `Funcionário: ${user.nome}\n`
            text += `Idade: ${user.idade}\n`
            text += `Salário: ${user.salario}\n`
            text += `Àrea: ${user.area}\n`
            text += `Ativo = ${user.ativo}\n`
        
            
        }
        text += "------------------------ \n"
    });

    resultado.textContent = text
}

