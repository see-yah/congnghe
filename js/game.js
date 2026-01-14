/**
 * Game JavaScript - Quiz game logic
 */

const QuizGame = (function() {
    // ===== QUIZ DATA =====
    const quizData = [
        {
            question: "Có mấy loại mạch logic tổng hợp đã được đề cập?",
            answers: ["2", "3", "4", "5"],
            correct: 3
        },
        {
            question: "Có mấy loại mạch dãy đã được đề cập?",
            answers: ["2", "3", "4", "5"],
            correct: 3
        },
        {
            question: "Đâu là khái niệm mạch logic tổng hợp?",
            answers: ["Là mạch được tạo thành từ các cổng logic cơ bản, trạng thái lối ra của mạch tại một thời điểm bất kì chỉ phụ thuộc vào tổ hợp các trạng thái logic ở lối vào tại thời điểm hiện tại mà không phụ thuộc vào trạng thái lối ra ở thời điểm trước đó.", "Là mạch được tạo thành từ các cổng logic cơ bản, trạng thái lối ra của mạch tại một thời điểm bất kì chỉ phụ thuộc vào tổ hợp các trạng thái logic ở lối vào tại thời điểm hiện tại mà phụ thuộc vào trạng thái lối ra ở thời điểm trước đó.", "Là mạch được tạo thành từ các cổng logic cơ bản, trạng thái lối ra của mạch tại một thời điểm bất kì chỉ phụ thuộc vào tổ hợp các trạng thái logic ở lối vào tại thời điểm hiện tại mà không phụ thuộc vào trạng thái lối ra ở thời điểm sau đó.", "Đáp án khác"],
            correct: 0
        },
        {
            question: "Mạch logic tổ hợp không bao gồm loại mạch nào sau đây?",
            answers: ["Mạch so sánh", "Bộ mã hóa", "Bộ đếm", "Bộ hợp kênh"],
            correct: 2
        },
        {
            question: "Mạch dãy khác mạch logic tổ hợp ở điểm nào?",
            answers: ["Chỉ dùng cổng AND, OR", "Không có phần tử nhớ", "Lối ra phụ thuộc cả trạng thái hiện tại và trước đó", "Không có lối vào"],
            correct: 2
        },
        {
            question: "Flip-Flop là gì?",
            answers: ["Một mạch khuếch đại", "Phần tử nhớ có hai trạng thái ổn định", "Một loại cổng logic", "Mạch chỉ dùng để so sánh"],
            correct: 1
        },
        {
            question: "Ứng dụng chính của mạch đếm nhị phân là gì?",
            answers: ["So sánh hai số", "Mã hóa dữ liệu", "Đếm xung và chia tần số", "Khuếch đại tín hiệu"],
            correct: 2
        },
        {
            question: "Mạch so sánh hai số trong bài học sử dụng các cổng logic nào?",
            answers: ["AND, OR", "NOT, AND, OR", "XOR, NOR", "NAND, NOR"],
            correct: 1
        },
        {
            question: "Mạch dãy bắt buộc phải có thành phần nào sau đây?",
            answers: ["Phần tử nhớ", "Bộ khuếch đại", "Cổng XOR", "Bộ so sánh"],
            correct: 0
        },
        {
            question: "Flip-Flop D thường được sử dụng trong mạch nào sau đây?",
            answers: ["Mạch đếm nhị phân", "Mạch giải mã", "Mạch redstone", "Mạch hợp kênh"],
            correct: 0
        }
    ];

    // ===== STATE =====
    let currentQuestion = 0;
    let userAnswers = new Array(quizData.length).fill(null);
    let isSubmitted = false;

    // ===== DOM ELEMENTS =====
    let questionNavList = null;
    let questionCard = null;
    let questionNumber = null;
    let questionText = null;
    let answersGrid = null;
    let answeredCount = null;
    let btnPrev = null;
    let btnNext = null;
    let btnSubmit = null;
    let resultModal = null;
    let scoreNumber = null;
    let resultMessage = null;
    let btnRetry = null;

    // ===== INITIALIZATION =====
    function init() {
        // Get DOM elements
        questionNavList = document.getElementById('questionNavList');
        questionCard = document.getElementById('questionCard');
        questionNumber = document.getElementById('questionNumber');
        questionText = document.getElementById('questionText');
        answersGrid = document.getElementById('answersGrid');
        answeredCount = document.getElementById('answeredCount');
        btnPrev = document.getElementById('btnPrev');
        btnNext = document.getElementById('btnNext');
        btnSubmit = document.getElementById('btnSubmit');
        resultModal = document.getElementById('resultModal');
        scoreNumber = document.getElementById('scoreNumber');
        resultMessage = document.getElementById('resultMessage');
        btnRetry = document.getElementById('btnRetry');

        if (!questionNavList) return;

        // Build question navigation
        buildQuestionNav();
        
        // Load first question
        loadQuestion(0);
        
        // Attach event listeners
        attachEventListeners();
    }

    // ===== BUILD QUESTION NAVIGATION =====
    function buildQuestionNav() {
        questionNavList.innerHTML = '';
        
        for (let i = 0; i < quizData.length; i++) {
            const navItem = document.createElement('div');
            navItem.className = 'question-nav-item';
            navItem.textContent = i + 1;
            navItem.dataset.index = i;
            navItem.addEventListener('click', () => goToQuestion(i));
            questionNavList.appendChild(navItem);
        }
        
        updateNavigation();
    }

    // ===== LOAD QUESTION =====
    function loadQuestion(index) {
        currentQuestion = index;
        const question = quizData[index];
        
        // Update question content
        questionNumber.textContent = `Câu ${index + 1}`;
        questionText.textContent = question.question;
        
        // Build answers
        answersGrid.innerHTML = '';
        const labels = ['A', 'B', 'C', 'D'];
        
        question.answers.forEach((answer, i) => {
            const answerOption = document.createElement('div');
            answerOption.className = 'answer-option';
            
            if (userAnswers[index] === i) {
                answerOption.classList.add('selected');
            }
            
            if (isSubmitted) {
                if (i === question.correct) {
                    answerOption.classList.add('correct');
                } else if (userAnswers[index] === i && i !== question.correct) {
                    answerOption.classList.add('incorrect');
                }
            }
            
            answerOption.innerHTML = `
                <span class="answer-label">${labels[i]}</span>
                <span class="answer-text">${answer}</span>
            `;
            
            if (!isSubmitted) {
                answerOption.addEventListener('click', () => selectAnswer(i));
            }
            
            answersGrid.appendChild(answerOption);
        });
        
        // Update navigation buttons
        updateNavigationButtons();
        updateNavigation();
        
        // Add animation
        questionCard.style.animation = 'none';
        questionCard.offsetHeight; // Trigger reflow
        questionCard.style.animation = 'fadeIn 0.3s ease';
    }

    // ===== SELECT ANSWER =====
    function selectAnswer(answerIndex) {
        if (isSubmitted) return;
        
        userAnswers[currentQuestion] = answerIndex;
        
        // Update UI
        const options = answersGrid.querySelectorAll('.answer-option');
        options.forEach((option, i) => {
            option.classList.toggle('selected', i === answerIndex);
        });
        
        // Update navigation
        updateNavigation();
        updateAnsweredCount();
    }

    // ===== NAVIGATION FUNCTIONS =====
    function goToQuestion(index) {
        if (index >= 0 && index < quizData.length) {
            loadQuestion(index);
        }
    }

    function goToPrevious() {
        if (currentQuestion > 0) {
            loadQuestion(currentQuestion - 1);
        }
    }

    function goToNext() {
        if (currentQuestion < quizData.length - 1) {
            loadQuestion(currentQuestion + 1);
        }
    }

    function updateNavigationButtons() {
        btnPrev.disabled = currentQuestion === 0;
        btnNext.disabled = currentQuestion === quizData.length - 1;
    }

    function updateNavigation() {
        const navItems = questionNavList.querySelectorAll('.question-nav-item');
        
        navItems.forEach((item, index) => {
            item.classList.remove('active', 'answered');
            
            if (index === currentQuestion) {
                item.classList.add('active');
            }
            
            if (userAnswers[index] !== null) {
                item.classList.add('answered');
            }
        });
    }

    function updateAnsweredCount() {
        const count = userAnswers.filter(a => a !== null).length;
        answeredCount.textContent = count;
    }

    // ===== SUBMIT QUIZ =====
    function submitQuiz() {
        // Check if all questions are answered
        const unanswered = userAnswers.filter(a => a === null).length;
        
        if (unanswered > 0) {
            const confirmSubmit = confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài?`);
            if (!confirmSubmit) return;
        }
        
        isSubmitted = true;
        
        // Calculate score
        let score = 0;
        userAnswers.forEach((answer, index) => {
            if (answer === quizData[index].correct) {
                score++;
            }
        });
        
        // Show result modal
        showResult(score);
        
        // Reload current question to show correct/incorrect
        loadQuestion(currentQuestion);
    }

    // ===== SHOW RESULT =====
    function showResult(score) {
        scoreNumber.textContent = score;
        
        let message = '';
        if (score === 10) {
            message = '🎉 Xuất sắc! Bạn đã trả lời đúng tất cả!';
        } else if (score >= 8) {
            message = '👏 Tuyệt vời! Kết quả rất tốt!';
        } else if (score >= 6) {
            message = '👍 Khá tốt! Hãy cố gắng thêm!';
        } else if (score >= 4) {
            message = '💪 Cần cải thiện thêm!';
        } else {
            message = '📚 Hãy ôn tập lại bài học nhé!';
        }
        
        resultMessage.textContent = message;
        resultModal.classList.add('active');
    }

    // ===== RETRY QUIZ =====
    function retryQuiz() {
        // Reset state
        currentQuestion = 0;
        userAnswers = new Array(quizData.length).fill(null);
        isSubmitted = false;
        
        // Update UI
        resultModal.classList.remove('active');
        updateAnsweredCount();
        loadQuestion(0);
    }

    // ===== EVENT LISTENERS =====
    function attachEventListeners() {
        btnPrev.addEventListener('click', goToPrevious);
        btnNext.addEventListener('click', goToNext);
        btnSubmit.addEventListener('click', submitQuiz);
        btnRetry.addEventListener('click', retryQuiz);
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (isSubmitted) return;
            
            switch(e.key) {
                case 'ArrowLeft':
                    goToPrevious();
                    break;
                case 'ArrowRight':
                    goToNext();
                    break;
                case '1':
                case '2':
                case '3':
                case '4':
                    selectAnswer(parseInt(e.key) - 1);
                    break;
                case 'a':
                case 'A':
                    selectAnswer(0);
                    break;
                case 'b':
                case 'B':
                    selectAnswer(1);
                    break;
                case 'c':
                case 'C':
                    selectAnswer(2);
                    break;
                case 'd':
                case 'D':
                    selectAnswer(3);
                    break;
            }
        });
        
        // Close modal on outside click
        resultModal.addEventListener('click', (e) => {
            if (e.target === resultModal) {
                resultModal.classList.remove('active');
            }
        });
    }

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', init);

    // Public API
    return {
        goToQuestion,
        retry: retryQuiz
    };
})();
