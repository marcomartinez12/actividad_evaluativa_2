        // Base de datos de preguntas con enfoque constructivista - Grado 11
        const questions = [
            {
                id: 1,
                question: "Resuelve la ecuación lineal:",
                equation: "5x - 12 = 3x + 8",
                options: ["x = 10", "x = 5", "x = 8", "x = 20"],
                correct: 0,
                hint: "Agrupa las x en un lado y los números en el otro. Resta 3x de ambos lados y suma 12 a ambos lados.",
                feedback: {
                    correct: "¡Excelente! Agrupaste correctamente: 5x - 3x = 8 + 12, obteniendo 2x = 20, por lo tanto x = 10. Este es el procedimiento estándar para resolver ecuaciones lineales.",
                    incorrect: "Analicemos: Resta 3x de ambos lados: 5x - 3x - 12 = 8, esto da 2x - 12 = 8. Ahora suma 12: 2x = 20. Finalmente divide entre 2: x = 10."
                },
                theory: "Las ecuaciones lineales se resuelven agrupando términos semejantes y usando operaciones inversas para despejar la variable.",
                realWorld: "Se usan en cálculo de presupuestos, conversión de unidades, problemas de velocidad constante y análisis de costos."
            },
            {
                id: 2,
                question: "Resuelve la ecuación cuadrática factorizando:",
                equation: "x² - 7x + 12 = 0",
                options: ["x = 3 o x = 4", "x = 2 o x = 6", "x = -3 o x = -4", "x = 1 o x = 12"],
                correct: 0,
                hint: "Busca dos números que multiplicados den 12 y sumados den -7. Piensa en (x - ?)(x - ?) = 0",
                feedback: {
                    correct: "¡Perfecto! Factorizaste correctamente: (x - 3)(x - 4) = 0. Cada factor puede ser cero, dando x = 3 o x = 4. Esta técnica de factorización es muy útil.",
                    incorrect: "Analicemos: Necesitamos dos números que multiplicados den 12 y sumados den -7. Esos son -3 y -4, porque (-3)×(-4) = 12 y (-3)+(-4) = -7. Entonces (x-3)(x-4) = 0, dando x = 3 o x = 4."
                },
                theory: "Las ecuaciones cuadráticas pueden resolverse factorizando cuando es posible encontrar dos números que cumplan las condiciones del trinomio.",
                realWorld: "Se usan en física para calcular trayectorias, en economía para maximizar ganancias, y en arquitectura para diseño de estructuras."
            },
            {
                id: 3,
                question: "Resuelve la ecuación con fracciones:",
                equation: "x/3 + 2 = x/2 - 1",
                options: ["x = 18", "x = 6", "x = 9", "x = 12"],
                correct: 0,
                hint: "Multiplica toda la ecuación por 6 (el MCM de 3 y 2) para eliminar los denominadores.",
                feedback: {
                    correct: "¡Excelente! Multiplicaste por 6: 2x + 12 = 3x - 6, luego agrupaste: 12 + 6 = 3x - 2x, obteniendo x = 18. Eliminar denominadores facilita la resolución.",
                    incorrect: "Paso a paso: El MCM de 3 y 2 es 6. Multiplica toda la ecuación por 6: 6(x/3) + 6(2) = 6(x/2) - 6(1), esto da 2x + 12 = 3x - 6. Reagrupa: 18 = x."
                },
                theory: "Para ecuaciones con fracciones, multiplicar por el MCM de los denominadores elimina las fracciones y simplifica la resolución.",
                realWorld: "Se aplican en recetas de cocina, mezclas químicas, proporciones en construcción y cálculo de velocidades promedio."
            },
            {
                id: 4,
                question: "Resuelve la ecuación exponencial simple:",
                equation: "2^x = 16",
                options: ["x = 4", "x = 8", "x = 2", "x = 16"],
                correct: 0,
                hint: "Piensa: ¿2 elevado a qué potencia da 16? Recuerda: 2¹=2, 2²=4, 2³=8, 2⁴=16",
                feedback: {
                    correct: "¡Correcto! Identificaste que 2⁴ = 16. Las ecuaciones exponenciales básicas se resuelven reconociendo las potencias.",
                    incorrect: "Reflexionemos: 2^x = 16 significa '2 elevado a qué número da 16'. Probemos: 2¹=2, 2²=4, 2³=8, 2⁴=16. Por lo tanto x = 4."
                },
                theory: "Las ecuaciones exponenciales simples se resuelven expresando ambos lados con la misma base y comparando exponentes.",
                realWorld: "Se usan en cálculo de interés compuesto, crecimiento poblacional, desintegración radiactiva y duplicación de datos."
            },
            {
                id: 5,
                question: "Resuelve la ecuación cuadrática usando la fórmula general:",
                equation: "x² + 5x + 6 = 0",
                options: ["x = -2 o x = -3", "x = 2 o x = 3", "x = -1 o x = -6", "x = 1 o x = 6"],
                correct: 0,
                hint: "Usa x = [-b ± √(b²-4ac)] / 2a. Aquí a=1, b=5, c=6. El discriminante es b²-4ac = 25-24 = 1.",
                feedback: {
                    correct: "¡Excelente! Aplicaste la fórmula: x = [-5 ± √1] / 2 = [-5 ± 1] / 2. Esto da x = -4/2 = -2 o x = -6/2 = -3.",
                    incorrect: "Analicemos: Con a=1, b=5, c=6, calculamos x = [-5 ± √(25-24)] / 2 = [-5 ± 1] / 2. Primera solución: (-5+1)/2 = -2. Segunda: (-5-1)/2 = -3."
                },
                theory: "La fórmula general x = [-b ± √(b²-4ac)] / 2a funciona para cualquier ecuación cuadrática, incluso cuando no se puede factorizar fácilmente.",
                realWorld: "Se usa en física para movimiento con aceleración, en ingeniería para diseño de parábolas, y en economía para optimización."
            },
            {
                id: 6,
                question: "Resuelve el sistema de ecuaciones lineales:",
                equation: "x + y = 10\nx - y = 4",
                options: ["x = 7, y = 3", "x = 6, y = 4", "x = 8, y = 2", "x = 5, y = 5"],
                correct: 0,
                hint: "Suma ambas ecuaciones para eliminar y. Luego sustituye el valor de x en cualquiera de las ecuaciones originales.",
                feedback: {
                    correct: "¡Perfecto! Sumaste las ecuaciones: (x+y) + (x-y) = 10+4, obteniendo 2x = 14, entonces x = 7. Sustituyendo: 7 + y = 10, por lo tanto y = 3.",
                    incorrect: "Paso a paso: Suma ambas ecuaciones: x+y+x-y = 10+4, las y se cancelan dando 2x = 14, entonces x = 7. Ahora usa x+y = 10: 7+y = 10, por lo tanto y = 3."
                },
                theory: "Los sistemas de ecuaciones lineales se resuelven usando métodos de suma/resta, sustitución o igualación para encontrar valores que satisfagan ambas ecuaciones.",
                realWorld: "Se usan en problemas de mezclas, análisis de oferta y demanda, planificación de producción y distribución de recursos."
            },
            {
                id: 7,
                question: "Resuelve la ecuación con exponente fraccionario:",
                equation: "x^(1/2) = 5  (Es decir, √x = 5)",
                options: ["x = 25", "x = 5", "x = 10", "x = 125"],
                correct: 0,
                hint: "Para eliminar la raíz cuadrada, eleva ambos lados al cuadrado. (√x)² = x y 5² = 25.",
                feedback: {
                    correct: "¡Excelente! Elevaste al cuadrado ambos lados: (√x)² = 5², obteniendo x = 25. Siempre verifica: √25 = 5 ✓",
                    incorrect: "Analicemos: √x = 5 significa que x es el número que al sacarle raíz cuadrada da 5. Si elevamos al cuadrado: x = 5² = 25. Verificamos: √25 = 5 ✓"
                },
                theory: "Las ecuaciones con raíces se resuelven elevando ambos lados a la potencia adecuada. Para raíz cuadrada se eleva al cuadrado.",
                realWorld: "Se aplican en cálculo de áreas (lado de un cuadrado dado su área), física (velocidad en caída libre), y geometría."
            }
        ];

        // Variables globales
        let currentQuestion = 0;
        let score = 0;
        let selectedAnswer = null;
        let hintsUsedCount = 0;
        let hintsUsedPerQuestion = new Array(questions.length).fill(false);
        let timerInterval = null;
        let timeRemaining = 300; // 5 minutos en segundos

        // Elementos del DOM
        const questionContainer = document.getElementById('questionContainer');
        const checkBtn = document.getElementById('checkBtn');
        const nextBtn = document.getElementById('nextBtn');
        const hintBtn = document.getElementById('hintBtn');
        const feedbackBox = document.getElementById('feedbackBox');
        const feedbackTitle = document.getElementById('feedbackTitle');
        const feedbackText = document.getElementById('feedbackText');
        const scoreDisplay = document.getElementById('scoreDisplay');
        const progressFill = document.getElementById('progressFill');
        const theoryText = document.getElementById('theoryText');
        const connectionText = document.getElementById('connectionText');
        const finalResults = document.getElementById('finalResults');
        const timerDisplay = document.getElementById('timerDisplay');
        const introScreen = document.getElementById('introScreen');
        const mainContent = document.getElementById('mainContent');

        // Función para iniciar la evaluación
        function startEvaluation() {
            introScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            startTimer();
            init();
        }

        // Función para iniciar el temporizador
        function startTimer() {
            timerInterval = setInterval(() => {
                timeRemaining--;
                updateTimerDisplay();

                if (timeRemaining <= 0) {
                    clearInterval(timerInterval);
                    timeUp();
                }
            }, 1000);
        }

        // Función para actualizar el display del temporizador
        function updateTimerDisplay() {
            const minutes = Math.floor(timeRemaining / 60);
            const seconds = timeRemaining % 60;
            const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            timerDisplay.textContent = display;

            // Cambiar color según el tiempo restante
            timerDisplay.classList.remove('warning', 'danger');
            if (timeRemaining <= 60) {
                timerDisplay.classList.add('danger');
            } else if (timeRemaining <= 120) {
                timerDisplay.classList.add('warning');
            }
        }

        // Función cuando se acaba el tiempo
        function timeUp() {
            alert('⏰ ¡Se acabó el tiempo! La evaluación ha finalizado.');
            showFinalResults();
        }

        // Inicializar actividad
        function init() {
            loadQuestion(currentQuestion);
            updateProgress();
        }

        // Cargar pregunta
        function loadQuestion(index) {
            const q = questions[index];
            
            questionContainer.innerHTML = `
                <div class="question-card active">
                    <div>
                        <span class="question-number">${index + 1}</span>
                        <span style="font-size: 1.1em; color: #1565c0; font-weight: bold;">de ${questions.length}</span>
                    </div>
                    <div class="question-text">${q.question}</div>
                    <div class="equation-display">${q.equation}</div>
                    <div class="options" id="options"></div>
                </div>
            `;

            const optionsContainer = document.getElementById('options');
            q.options.forEach((option, i) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.textContent = option;
                btn.onclick = () => selectAnswer(i);
                optionsContainer.appendChild(btn);
            });

            // Actualizar teoría y conexiones
            theoryText.textContent = q.theory;
            connectionText.textContent = q.realWorld;

            // Resetear estado
            selectedAnswer = null;
            checkBtn.disabled = true;
            nextBtn.style.display = 'none';
            feedbackBox.classList.remove('show', 'correct', 'incorrect');
            hintBtn.disabled = false;
            hintBtn.textContent = '💡 Obtener Pista';
        }

        // Seleccionar respuesta
        function selectAnswer(index) {
            selectedAnswer = index;
            
            const optionBtns = document.querySelectorAll('.option-btn');
            optionBtns.forEach((btn, i) => {
                btn.classList.remove('selected');
                if (i === index) {
                    btn.classList.add('selected');
                }
            });

            checkBtn.disabled = false;
        }

        // Verificar respuesta
        checkBtn.onclick = function() {
            const q = questions[currentQuestion];
            const optionBtns = document.querySelectorAll('.option-btn');
            
            // Deshabilitar opciones
            optionBtns.forEach(btn => btn.disabled = true);
            checkBtn.disabled = true;
            hintBtn.disabled = true;

            // Marcar respuestas
            optionBtns[q.correct].classList.add('correct');
            
            if (selectedAnswer === q.correct) {
                // Respuesta correcta
                score++;
                feedbackBox.classList.add('show', 'correct');
                feedbackTitle.innerHTML = '✅ ¡Excelente! Respuesta Correcta';
                feedbackText.textContent = q.feedback.correct;
            } else {
                // Respuesta incorrecta
                optionBtns[selectedAnswer].classList.add('incorrect');
                feedbackBox.classList.add('show', 'incorrect');
                feedbackTitle.innerHTML = '❌ No es correcto, pero aprendamos juntos';
                feedbackText.textContent = q.feedback.incorrect;
            }

            updateScore();
            nextBtn.style.display = 'inline-block';
        };

        // Siguiente pregunta
        nextBtn.onclick = function() {
            currentQuestion++;
            
            if (currentQuestion < questions.length) {
                loadQuestion(currentQuestion);
                updateProgress();
            } else {
                showFinalResults();
            }
        };

        // Mostrar pista
        hintBtn.onclick = function() {
            const q = questions[currentQuestion];
            
            if (!hintsUsedPerQuestion[currentQuestion]) {
                hintsUsedCount++;
                hintsUsedPerQuestion[currentQuestion] = true;
            }

            feedbackBox.classList.add('show');
            feedbackBox.classList.remove('correct', 'incorrect');
            feedbackBox.style.background = '#fff9e6';
            feedbackBox.style.borderColor = '#f39c12';
            feedbackTitle.innerHTML = '💡 Pista para Pensar';
            feedbackText.innerHTML = `<strong>Estrategia:</strong> ${q.hint}`;
            
            hintBtn.textContent = '✓ Pista mostrada';
            hintBtn.disabled = true;
        };

        // Actualizar puntuación
        function updateScore() {
            scoreDisplay.textContent = `${score}/${questions.length}`;
        }

        // Actualizar progreso
        function updateProgress() {
            const progress = ((currentQuestion + 1) / questions.length) * 100;
            progressFill.style.width = progress + '%';
            progressFill.textContent = Math.round(progress) + '%';
        }

        // Mostrar resultados finales
        function showFinalResults() {
            clearInterval(timerInterval); // Detener el temporizador
            document.querySelector('.main-content').style.display = 'none';
            document.querySelector('.progress-container').style.display = 'none';
            document.querySelector('.timer-container').style.display = 'none';
            finalResults.classList.add('show');

            const percentage = Math.round((score / questions.length) * 100);
            
            document.getElementById('finalScore').textContent = score;
            document.getElementById('finalPercentage').textContent = percentage + '%';
            document.getElementById('hintsUsed').textContent = hintsUsedCount;

            // Emoji según desempeño
            let emoji = '🎉';
            if (percentage === 100) emoji = '🏆';
            else if (percentage >= 80) emoji = '🌟';
            else if (percentage >= 60) emoji = '👍';
            else emoji = '💪';
            
            document.getElementById('celebrationEmoji').textContent = emoji;
        }

        // Guardar reflexión
        function saveReflection() {
            const reflection = document.getElementById('reflectionText').value;
            if (reflection.trim()) {
                alert('¡Reflexión guardada! La metacognición es clave para un aprendizaje profundo. Has reflexionado sobre tu proceso, lo cual te ayudará a mejorar continuamente.');
            } else {
                alert('Por favor escribe tu reflexión antes de guardar.');
            }
        }

        // Reiniciar actividad
        function restartActivity() {
            currentQuestion = 0;
            score = 0;
            selectedAnswer = null;
            hintsUsedCount = 0;
            hintsUsedPerQuestion = new Array(questions.length).fill(false);
            timeRemaining = 300;

            clearInterval(timerInterval);

            finalResults.classList.remove('show');
            mainContent.classList.add('hidden');
            introScreen.classList.remove('hidden');
            document.getElementById('reflectionText').value = '';
        }
