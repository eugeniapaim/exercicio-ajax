$(document).ready(function(){
    $.get("https://api.github.com/users/eugeniapaim", function(data){
        
        const user = data.name;
        const avatar = data.avatar_url;
        const profile = data.html_url;
        const nickname = data.login;
        const repos = data.public_repos;
        const followers = data.followers;
        const following = data.following;
        const botao = document.querySelector(".profile-link");
        

        $(".profile-name").text(user) // aqui ele seleciona o elemento pelo nome da classe e troca o texto
        $(".profile-username").text(`@${nickname}`)
        $(".profile-avatar").attr("src", avatar) // aqui ele seleciona o elemento pela classe e troca o atributo src
        $("#repos").text(repos)
        $("#followers").text(followers)
        $("#following").text(following)
        

        $(botao).click(function(){
            window.open(profile);
        })

    });
})