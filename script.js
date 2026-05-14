// Substitua 'seu-usuario' pelo seu nome de usuário real do GitHub
const usuarioGithub = 'valdi-alves'; // Coloque seu user aqui

async function buscarProjetos() {
    const container = document.getElementById('lista-projetos');
    
    try {
        const resposta = await fetch(`https://api.github.com/users/${usuarioGithub}/repos?sort=updated&per_page=6`);
        const repositorios = await resposta.json();

        container.innerHTML = ""; // Limpa o carregando

        repositorios.forEach(repo => {
            // Criar o card apenas se o repositório não for um fork
            if (!repo.fork) {
                const card = document.createElement('div');
                card.className = 'card';
                
                card.innerHTML = `
                    <h3>${repo.name.replace(/-/g, ' ')}</h3>
                    <p>${repo.description || "Projeto incrível em desenvolvimento!"}</p>
                    <div style="margin-top: 15px;">
                        <span style="font-size: 0.8rem; background: #fff; padding: 5px 10px; border-radius: 20px;">
                            ${repo.language || 'Code'}
                        </span>
                    </div>
                    <br>
                    <a href="${repo.html_url}" target="_blank" style="color: #0ea5e9; text-decoration: none; font-weight: bold;">Ver no GitHub →</a>
                `;
                
                container.appendChild(card);
            }
        });
        const textElement = document.getElementById('typing-text');
const words = ["Desenvolvedor Web", "Freelancer", "Especialista em Soluções"];
let wordIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < words[wordIndex].length) {
        textElement.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}
window.onscroll = function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
};
function erase() {
    if (charIndex > 0) {
        textElement.textContent = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500);
    }
}
type(); // Inicia a animação
    } catch (erro) {
        console.error("Erro ao buscar projetos:", erro);
        container.innerHTML = "<p>Ops! Não foi possível carregar os projetos agora.</p>";
    }
}

// Inicia a busca quando a página carregar
window.onload = buscarProjetos;