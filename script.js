// Neste caso, o CSS `cursor: pointer` no `.search-button` já faz
        // o efeito do cursor "mãozinha" nativamente. O JS aqui pode ser
        // usado para adicionar uma ação de clique.

        const searchButton = document.getElementById('searchButton');
        const searchInput = document.getElementById('searchInput');

        // Adiciona um evento de clique ao botão
        searchButton.addEventListener('click', function() {
            const searchTerm = searchInput.value;
            if (searchTerm) {
                alert('Você pesquisou por: ' + searchTerm);
                // Aqui você adicionaria o código para buscar de verdade.
            } else {
                alert('Por favor, digite um termo de pesquisa.');
            }
        });