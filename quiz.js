const bancoDeQuestoes = [
    // ---------------- NÍVEL 1 ----------------
    {
      tipo: "objetiva",
      pergunta: "1. Qual a principal característica do BubbleSort?",
      alternativas: [
        "Divide a lista em metades e ordena recursivamente.",
        "Compara pares adjacentes e os troca se necessário.",
        "Escolhe sempre o menor elemento para colocar na frente.",
        "Utiliza partição para dividir em sublistas."
      ],
      correta: 1
    },
    {
      tipo: "objetiva",
      pergunta: "2. O SelectionSort funciona escolhendo:",
      alternativas: [
        "O maior elemento e colocando-o no início.",
        "O menor elemento e colocando-o no início.",
        "O elemento do meio para servir de pivô.",
        "Dois elementos consecutivos para trocar."
      ],
      correta: 1
    },
    {
      tipo: "objetiva",
      pergunta: "3. O MergeSort é baseado na técnica de:",
      alternativas: [
        "Divisão e conquista.",
        "Troca de pares.",
        "Seleção direta.",
        "Inserção sequencial."
      ],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "4. O QuickSort utiliza qual estratégia para ordenar?",
      alternativas: [
        "Escolhe um pivô e divide a lista em duas partes.",
        "Sempre troca elementos adjacentes.",
        "Escolhe o menor elemento de cada vez.",
        "Ordena sem recursão."
      ],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "5. Em sua pior hipótese, o BubbleSort tem complexidade:",
      alternativas: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
      correta: 2
    },
    {
      tipo: "objetiva",
      pergunta: "6. O SelectionSort realiza quantas trocas no pior caso?",
      alternativas: ["O(n²)", "O(n log n)", "O(n)", "O(1)"],
      correta: 2
    },
    {
      tipo: "objetiva",
      pergunta: "7. Qual algoritmo é geralmente mais eficiente para listas grandes?",
      alternativas: ["BubbleSort", "SelectionSort", "MergeSort", "Nenhum dos anteriores"],
      correta: 2
    },
    {
      tipo: "objetiva",
      pergunta: "8. O QuickSort tem complexidade média de:",
      alternativas: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
      correta: 1
    },
    {
      tipo: "objetiva",
      pergunta: "9. O BubbleSort pode ser otimizado parando quando:",
      alternativas: [
        "O pivô é escolhido.",
        "Nenhuma troca ocorre em uma passagem.",
        "O menor elemento é encontrado.",
        "A lista é dividida em duas."
      ],
      correta: 1
    },
    {
      tipo: "objetiva",
      pergunta: "10. O MergeSort requer memória auxiliar de:",
      alternativas: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correta: 2
    },
    {
      tipo: "objetiva",
      pergunta: "11. Qual destes algoritmos é não recursivo em sua forma tradicional?",
      alternativas: ["MergeSort", "QuickSort", "SelectionSort", "Nenhum"],
      correta: 2
    },
    {
      tipo: "objetiva",
      pergunta: "12. Quando o QuickSort atinge pior desempenho?",
      alternativas: [
        "Quando a lista já está ordenada e o pivô é sempre o menor/maior.",
        "Quando a lista contém elementos repetidos.",
        "Quando a lista é pequena.",
        "Nunca."
      ],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "13. Qual algoritmo é considerado estável?",
      alternativas: ["BubbleSort", "SelectionSort", "QuickSort", "Nenhum deles"],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "14. Se a lista tem apenas 5 elementos, qual algoritmo geralmente é mais simples de implementar?",
      alternativas: ["QuickSort", "MergeSort", "BubbleSort", "Nenhum"],
      correta: 2
    },
    {
      tipo: "objetiva",
      pergunta: "15. O MergeSort foi proposto por:",
      alternativas: ["John von Neumann", "Donald Knuth", "Robert Floyd", "Alan Turing"],
      correta: 0
    },
  
    // ---------------- NÍVEL 2 ----------------
    {
      tipo: "objetiva",
      pergunta: "1. O número máximo de comparações no SelectionSort é:",
      alternativas: ["n(n-1)/2", "n log n", "n² log n", "n"],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "2. Se aplicarmos BubbleSort em uma lista já ordenada, o número de trocas será:",
      alternativas: ["0", "1", "n", "n²"],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "3. O MergeSort é considerado estável porque:",
      alternativas: [
        "Mantém a ordem relativa de elementos iguais.",
        "Sempre usa o mesmo pivô.",
        "Não realiza trocas.",
        "Divide exatamente no meio."
      ],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "4. O QuickSort, em sua pior hipótese, tem complexidade:",
      alternativas: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "5. Em termos de memória, qual algoritmo é mais eficiente?",
      alternativas: ["QuickSort", "MergeSort", "BubbleSort", "SelectionSort"],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "6. Qual é a complexidade esperada do QuickSort?",
      alternativas: ["O(n²)", "O(n log n)", "O(log n)", "O(n)"],
      correta: 1
    },
    {
      tipo: "objetiva",
      pergunta: "7. O BubbleSort pode ser considerado eficiente para:",
      alternativas: ["Listas pequenas.", "Listas muito grandes.", "Qualquer lista.", "Listas de strings."],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "8. O SelectionSort é considerado instável porque:",
      alternativas: [
        "Pode trocar elementos iguais de posição.",
        "Requer muita memória.",
        "Não é recursivo.",
        "Usa pivô."
      ],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "9. O MergeSort é especialmente útil em:",
      alternativas: [
        "Grandes volumes de dados externos (disco).",
        "Pequenas listas.",
        "Quando não há memória extra.",
        "Dados aleatórios pequenos."
      ],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "10. Se n=1024, o MergeSort terá profundidade de recursão igual a:",
      alternativas: ["10", "100", "512", "1024"],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "11. O QuickSort usa partição. Isso significa:",
      alternativas: [
        "Escolhe um pivô e rearranja os elementos.",
        "Divide ao meio independentemente do conteúdo.",
        "Sempre compara pares adjacentes.",
        "Escolhe o menor elemento."
      ],
      correta: 0
    },
    {
      tipo: "objetiva",
      pergunta: "12. Qual algoritmo apresenta melhor desempenho médio?",
      alternativas: ["BubbleSort", "SelectionSort", "MergeSort", "QuickSort"],
      correta: 3
    },
    {
      tipo: "objetiva",
      pergunta: "13. O algoritmo de ordenação com menor número de trocas é:",
      alternativas: ["BubbleSort", "SelectionSort", "MergeSort", "QuickSort"],
      correta: 1
    }
  ];
  
  const questoes = bancoDeQuestoes.filter(q => q.tipo === "objetiva");
let questaoAtual = 0;
let pontuacao = 0;
let respostasUsuario = []; // <- guarda as respostas que o usuário marcou

function mostrarQuestao() {
  const quizDiv = document.getElementById("quiz");
  quizDiv.innerHTML = "";

  if (questaoAtual < questoes.length) {
    const q = questoes[questaoAtual];
    const perguntaElem = document.createElement("div");
    perguntaElem.className = "question";
    perguntaElem.textContent = q.pergunta;
    quizDiv.appendChild(perguntaElem);

    const ul = document.createElement("ul");
    ul.className = "options";

    q.alternativas.forEach((alt, i) => {
      const li = document.createElement("li");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "questao";
      input.value = i;
      li.appendChild(input);
      li.appendChild(document.createTextNode(alt));
      ul.appendChild(li);
    });

    quizDiv.appendChild(ul);
  } else {
    mostrarResultado();
  }
}

function nextQuestion() {
  const selecionado = document.querySelector("input[name='questao']:checked");
  if (selecionado) {
    const resposta = parseInt(selecionado.value);
    respostasUsuario.push(resposta); // salva resposta escolhida

    if (resposta === questoes[questaoAtual].correta) {
      pontuacao++;
    }
    questaoAtual++;
    mostrarQuestao();
  } else {
    alert("Por favor, selecione uma resposta!");
  }
}

function mostrarResultado() {
  document.getElementById("quiz").style.display = "none";
  document.querySelector(".btn").style.display = "none";
  const resultDiv = document.getElementById("result");
  resultDiv.style.display = "block";
  resultDiv.innerHTML = `<p>Você acertou ${pontuacao} de ${questoes.length} questões.</p>`;

  // Exibir gabarito
  const gabaritoDiv = document.createElement("div");
  gabaritoDiv.className = "gabarito";

  questoes.forEach((q, i) => {
    const questaoBlock = document.createElement("div");
    questaoBlock.className = "questao-gabarito";

    const titulo = document.createElement("p");
    titulo.innerHTML = `<strong>${q.pergunta}</strong>`;
    questaoBlock.appendChild(titulo);

    q.alternativas.forEach((alt, idx) => {
      const respostaCerta = idx === q.correta;
      const respostaMarcada = respostasUsuario[i] === idx;

      const altElem = document.createElement("p");
      altElem.textContent = alt;

      if (respostaCerta) {
        altElem.style.color = "green";
        altElem.style.fontWeight = "bold";
      }
      if (respostaMarcada && !respostaCerta) {
        altElem.style.color = "red";
      }

      questaoBlock.appendChild(altElem);
    });

    gabaritoDiv.appendChild(questaoBlock);
  });

  resultDiv.appendChild(gabaritoDiv);
}

mostrarQuestao();