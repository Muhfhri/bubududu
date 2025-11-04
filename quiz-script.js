// Quiz Love Story - Bubu Dudu Anniversary
class LoveQuiz {
    constructor() {
        this.score = 0;
        this.totalQuestions = 9;
        this.answeredQuestions = 0;
        this.loveMeter = 100;
        this.currentQuestion = 1;
        this.storageKey = 'bubu_dudu_quiz_completed';
        
        this.init();
    }
    
    init() {
        console.log('💕 Love Quiz initialized!');
        
        // Check for secret reset URL
        const wasReset = this.checkSecretReset();
        
        // Check if quiz already completed (skip if just reset)
        if (!wasReset && this.isQuizCompleted()) {
            this.showAlreadyCompleted();
            return;
        }
        
        // Check if quiz has progress and block if so
        if (!wasReset && this.hasProgress()) {
            this.showProgressBlocked();
            return;
        }
        
        // Initialize AOS
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        }
        
        this.setupEventListeners();
        this.updateLoveMeter();
    }
    
    checkSecretReset() {
        const urlParams = new URLSearchParams(window.location.search);
        const resetKey = urlParams.get('reset_bubu_dudu_secret_ayang_embul_2025');
        
        if (resetKey === 'fachri_loves_embul_forever') {
            // Clear quiz data and progress
            localStorage.removeItem(this.storageKey);
            localStorage.removeItem(this.storageKey + '_progress');
            
            // Show reset confirmation
            const quizHeader = document.querySelector('.text-center.mb-12');
            quizHeader.innerHTML = `
                <div class="alert alert-success shadow-lg max-w-2xl mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                        <h3 class="font-bold">Quiz berhasil direset!</h3>
                        <div class="text-xs">Embul sekarang bisa ngerjain quiz lagi 😊</div>
                    </div>
                </div>
                <h1 class="text-5xl md:text-6xl font-bold font-display mb-6">
                    <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                        Quiz Cinta
                    </span>
                </h1>
                <p class="text-xl text-purple-800 mb-8">
                    Seberapa ingat Embul sama momen-momen spesial kita? 💕
                </p>
            `;
            
            // Clean URL without reload
            const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);
            
            console.log('🔄 Quiz reset successful!');
            return true; // Return true to indicate reset occurred
        }
        return false; // Return false if no reset
    }
    
    isQuizCompleted() {
        const completed = localStorage.getItem(this.storageKey) !== null;
        console.log('🔍 Checking if quiz completed:', completed, 'Storage key:', this.storageKey);
        return completed;
    }
    
    markQuizCompleted(score, loveMeter) {
        try {
            const quizResult = {
                score: score,
                loveMeter: loveMeter,
                completedAt: new Date().toISOString(),
                date: new Date().toLocaleDateString('id-ID')
            };
            localStorage.setItem(this.storageKey, JSON.stringify(quizResult));
            console.log('💾 Quiz marked as completed:', quizResult);
            console.log('🔍 Verifying storage:', localStorage.getItem(this.storageKey));
            
            // Double check that it was saved
            const verification = localStorage.getItem(this.storageKey);
            if (!verification) {
                console.error('❌ Failed to save to localStorage!');
                alert('Warning: Quiz completion could not be saved. You may be able to retake the quiz.');
            }
        } catch (error) {
            console.error('❌ Error saving quiz completion:', error);
            alert('Warning: Quiz completion could not be saved. You may be able to retake the quiz.');
        }
    }
    
    getQuizResult() {
        const result = localStorage.getItem(this.storageKey);
        return result ? JSON.parse(result) : null;
    }
    
    saveProgress() {
        try {
            const progressKey = this.storageKey + '_progress';
            const progress = {
                answeredQuestions: this.answeredQuestions,
                score: this.score,
                loveMeter: this.loveMeter,
                timestamp: Date.now()
            };
            localStorage.setItem(progressKey, JSON.stringify(progress));
            console.log('📝 Progress saved:', progress);
        } catch (error) {
            console.error('❌ Error saving progress:', error);
        }
    }
    
    loadProgress() {
        try {
            const progressKey = this.storageKey + '_progress';
            const progress = localStorage.getItem(progressKey);
            if (progress) {
                const data = JSON.parse(progress);
                console.log('📖 Progress loaded:', data);
                return data;
            }
        } catch (error) {
            console.error('❌ Error loading progress:', error);
        }
        return null;
    }
    
    hasProgress() {
        const progressKey = this.storageKey + '_progress';
        return localStorage.getItem(progressKey) !== null;
    }
    
    showProgressBlocked() {
        const progress = this.loadProgress();
        
        // Hide quiz container
        document.getElementById('quiz-container').style.display = 'none';
        
        // Show progress blocked message
        const quizHeader = document.querySelector('.text-center.mb-12');
        quizHeader.innerHTML = `
            <h1 class="text-5xl md:text-6xl font-bold font-display mb-6">
                <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    Quiz Sedang Berjalan
                </span>
            </h1>
            <p class="text-xl text-purple-800 mb-8">
                Embul udah mulai ngerjain quiz ini tapi belum selesai! 😅
            </p>
            <div class="alert alert-warning shadow-lg max-w-2xl mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 w-6 h-6" fill="none" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.96-.833-2.73 0L3.084 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <div class="text-left">
                    <h3 class="font-bold">Quiz Tidak Bisa Diulang!</h3>
                    <div class="text-sm">
                        Progress: ${progress ? progress.answeredQuestions : 0}/9 soal<br>
                        Score: ${progress ? progress.score : 0}/9 | Love Meter: ${progress ? progress.loveMeter : 100}%<br>
                        <strong>Cuma ada satu kesempatan ya sayang! 💕</strong>
                    </div>
                </div>
            </div>
        `;
        
        // Show final result section
        const resultsElement = document.getElementById('quiz-results');
        resultsElement.classList.remove('hidden');
        
        const resultIcon = document.getElementById('result-icon');
        const resultTitle = document.getElementById('result-title');
        const resultMessage = document.getElementById('result-message');
        
        resultIcon.textContent = '⏸️💔';
        resultTitle.textContent = 'Quiz Terhenti!';
        resultTitle.className = 'text-4xl font-bold font-display mb-4 text-orange-600';
        resultMessage.innerHTML = `
            <span class="text-orange-600">Quiz belum selesai tapi sudah tidak bisa dilanjutkan!</span><br>
            Embul udah jawab ${progress ? progress.answeredQuestions : 0} dari 9 soal.<br>
            Seharusnya diselesaikan dalam satu kali duduk tanpa refresh! 😅<br><br>
            <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                <p class="text-pink-700 font-semibold mb-3">💕 Ingin mengulang quiz?</p>
                <p class="text-sm text-pink-600 mb-4">
                    Masukkan kunci reset yang kamu dapat dari Ayang! 🗝️
                </p>
                <button onclick="loveQuiz.showResetKeyModal()" class="btn btn-primary btn-sm">
                    🔑 Masukkan Kunci Reset
                </button>
            </div>
        `;
    }
    
    showAlreadyCompleted() {
        const result = this.getQuizResult();
        
        // Hide quiz container
        document.getElementById('quiz-container').style.display = 'none';
        
        // Show already completed message
        const quizHeader = document.querySelector('.text-center.mb-12');
        quizHeader.innerHTML = `
            <h1 class="text-5xl md:text-6xl font-bold font-display mb-6">
                <span class="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    Quiz Sudah Selesai
                </span>
            </h1>
            <p class="text-xl text-purple-800 mb-8">
                Embul udah pernah ikutan quiz ini! Cuma boleh sekali aja ya sayang 😊
            </p>
            <div class="alert alert-info shadow-lg max-w-2xl mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div class="text-left">
                    <h3 class="font-bold">Hasil Quiz Terakhir:</h3>
                    <div class="text-sm">
                        Score: ${result.score}/9 | Love Meter: ${result.loveMeter}%<br>
                        Tanggal: ${result.date}
                    </div>
                </div>
            </div>
        `;
        
        // Show final result
        this.showPreviousResults(result);
    }
    
    showPreviousResults(result) {
        const resultsElement = document.getElementById('quiz-results');
        resultsElement.classList.remove('hidden');
        
        const resultIcon = document.getElementById('result-icon');
        const resultTitle = document.getElementById('result-title');
        const resultMessage = document.getElementById('result-message');
        
        // Show previous result
        if (result.score === 9 && result.loveMeter === 100) {
            resultIcon.textContent = '👑💕';
            resultTitle.textContent = 'Perfect Love!';
            resultTitle.className = 'text-4xl font-bold font-display mb-4 text-pink-600';
            resultMessage.innerHTML = `
                <span class="text-pink-600">Embul adalah pacar terbaik di dunia!</span><br>
                Hasil quiz terakhir: Semua jawaban benar dan cinta 100%! 
                Ayang bangga banget punya Embul! 💕✨<br><br>
                <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                    <p class="text-pink-700 font-semibold mb-3">💕 Ingin mengulang quiz?</p>
                    <p class="text-sm text-pink-600 mb-4">
                        Masukkan kunci reset yang kamu dapat dari Ayang! 🗝️
                    </p>
                    <button onclick="loveQuiz.showResetKeyModal()" class="btn btn-primary btn-sm">
                        🔑 Masukkan Kunci Reset
                    </button>
                </div>
            `;
        } else if (result.score >= 7) {
            resultIcon.textContent = '😍💖';
            resultTitle.textContent = 'Great Love!';
            resultTitle.className = 'text-4xl font-bold font-display mb-4 text-purple-600';
            resultMessage.innerHTML = `
                <span class="text-purple-600">Embul masih sayang banget sama Ayang!</span><br>
                Hasil quiz terakhir: ${result.score}/9 - Love Meter: ${result.loveMeter}%<br>
                Embul masih ingat yang penting-penting! 💕<br><br>
                <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                    <p class="text-pink-700 font-semibold mb-3">💕 Ingin mengulang quiz?</p>
                    <p class="text-sm text-pink-600 mb-4">
                        Masukkan kunci reset yang kamu dapat dari Ayang! 🗝️
                    </p>
                    <button onclick="loveQuiz.showResetKeyModal()" class="btn btn-primary btn-sm">
                        🔑 Masukkan Kunci Reset
                    </button>
                </div>
            `;
        } else if (result.score >= 4) {
            resultIcon.textContent = '😅💛';
            resultTitle.textContent = 'Need More Love!';
            resultTitle.className = 'text-4xl font-bold font-display mb-4 text-orange-600';
            resultMessage.innerHTML = `
                <span class="text-orange-600">Embul mulai lupa nih sama Ayang...</span><br>
                Hasil quiz terakhir: ${result.score}/9 - Love Meter: ${result.loveMeter}%<br>
                Kayaknya perlu lebih perhatian sama relationship kita! 💛<br><br>
                <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                    <p class="text-pink-700 font-semibold mb-3">💕 Ingin mengulang quiz?</p>
                    <p class="text-sm text-pink-600 mb-4">
                        Masukkan kunci reset yang kamu dapat dari Ayang! 🗝️
                    </p>
                    <button onclick="loveQuiz.showResetKeyModal()" class="btn btn-primary btn-sm">
                        🔑 Masukkan Kunci Reset
                    </button>
                </div>
            `;
        } else {
            resultIcon.textContent = '💔😢';
            resultTitle.textContent = 'Love Crisis!';
            resultTitle.className = 'text-4xl font-bold font-display mb-4 text-red-600';
            resultMessage.innerHTML = `
                <span class="text-red-600">Embul udah lupa banget sama Ayang! 😭</span><br>
                Hasil quiz terakhir: ${result.score}/9 - Love Meter: ${result.loveMeter}%<br>
                Masa momen-momen penting kita dilupain? Sedih banget! 💔<br><br>
                <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                    <p class="text-pink-700 font-semibold mb-3">💕 Ingin mengulang quiz?</p>
                    <p class="text-sm text-pink-600 mb-4">
                        Masukkan kunci reset yang kamu dapat dari Ayang! 🗝️
                    </p>
                    <button onclick="loveQuiz.showResetKeyModal()" class="btn btn-primary btn-sm">
                        🔑 Masukkan Kunci Reset
                    </button>
                </div>
            `;
        }
    }
    
    setupEventListeners() {
        // Add click listeners to all quiz options
        const options = document.querySelectorAll('.quiz-option');
        console.log('🎯 Found', options.length, 'quiz options');
        
        options.forEach(option => {
            option.addEventListener('click', (e) => {
                console.log('🖱️ Option clicked:', option);
                this.handleAnswer(option);
            });
        });
    }
    
    handleAnswer(optionElement) {
        const questionCard = optionElement.closest('.quiz-question');
        const questionNum = parseInt(questionCard.dataset.question);
        const isCorrect = optionElement.dataset.correct === 'true';
        
        console.log('📝 Handling answer for question', questionNum, 'Correct:', isCorrect);
        
        // Disable all options in this question
        const allOptions = questionCard.querySelectorAll('.quiz-option');
        allOptions.forEach(opt => {
            opt.disabled = true;
            opt.classList.remove('hover:btn-success', 'hover:btn-error', 'hover:scale-105');
            opt.style.pointerEvents = 'none';
        });
        
        // Style the selected option
        if (isCorrect) {
            optionElement.classList.add('btn-success');
            this.score++;
            console.log(`✅ Correct answer! Love meter stays: ${this.loveMeter}%`);
            this.showCorrectFeedback(questionCard);
            this.createHeartExplosion();
        } else {
            optionElement.classList.add('btn-error');
            this.loveMeter = Math.max(0, this.loveMeter - 11); // Reduce love meter by ~11% for 9 questions, minimum 0
            console.log(`❌ Wrong answer! Love meter now: ${this.loveMeter}%`);
            this.showWrongFeedback(questionCard, questionNum);
            this.createSadEffect();
        }
        
        // Show correct answer
        allOptions.forEach(opt => {
            if (opt.dataset.correct === 'true') {
                opt.classList.add('btn-success');
                opt.classList.add('animate__animated', 'animate__pulse');
            }
        });
        
        this.answeredQuestions++;
        this.updateScore();
        this.updateLoveMeter();
        
        // Save current progress to prevent refreshing
        this.saveProgress();
        
        // Check if quiz is complete
        setTimeout(() => {
            if (this.answeredQuestions === this.totalQuestions) {
                this.showResults();
            }
        }, 2000);
    }
    
    showCorrectFeedback(questionCard) {
        const feedback = document.createElement('div');
        feedback.className = 'alert alert-success mt-4 animate__animated animate__fadeInUp';
        feedback.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span><strong>Benar!</strong> Embul masih ingat dengan baik! Ayang senang banget! 💕</span>
        `;
        questionCard.querySelector('.card-body').appendChild(feedback);
    }
    
    showWrongFeedback(questionCard, questionNum) {
        const feedback = document.createElement('div');
        feedback.className = 'alert alert-error mt-4 animate__animated animate__fadeInUp';
        feedback.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span><strong>Salah!</strong> Embul lupa nih... Love meter berkurang -11%! 💔</span>
        `;
        questionCard.querySelector('.card-body').appendChild(feedback);
        
        // Show special warnings for specific questions
        if (questionNum === 2) {
            document.getElementById('q2-warning').classList.remove('hidden');
        } else if (questionNum === 4) {
            document.getElementById('q4-warning').classList.remove('hidden');
        } else if (questionNum === 6) {
            document.getElementById('q6-warning').classList.remove('hidden');
        }
    }
    
    updateScore() {
        document.getElementById('current-score').textContent = this.score;
    }
    
    updateLoveMeter() {
        const loveMeterElement = document.getElementById('love-meter');
        const loveStatusElement = document.getElementById('love-status');
        
        loveMeterElement.style.width = this.loveMeter + '%';
        
        // Update love meter color and text based on percentage
        if (this.loveMeter >= 80) {
            loveMeterElement.className = 'bg-gradient-to-r from-pink-500 to-red-500 h-6 rounded-full transition-all duration-1000 flex items-center justify-center text-white font-bold text-xs overflow-hidden';
            loveMeterElement.textContent = this.loveMeter + '% ❤️';
            loveStatusElement.textContent = 'Embul masih sayang banget sama Ayang! 💕';
            loveStatusElement.className = 'text-lg font-semibold text-pink-600';
        } else if (this.loveMeter >= 60) {
            loveMeterElement.className = 'bg-gradient-to-r from-yellow-500 to-orange-500 h-6 rounded-full transition-all duration-1000 flex items-center justify-center text-white font-bold text-xs overflow-hidden';
            loveMeterElement.textContent = this.loveMeter + '% 😟';
            loveStatusElement.textContent = 'Hmm, rasa sayang Embul mulai berkurang nih...';
            loveStatusElement.className = 'text-lg font-semibold text-orange-600';
        } else if (this.loveMeter >= 40) {
            loveMeterElement.className = 'bg-gradient-to-r from-orange-500 to-red-600 h-6 rounded-full transition-all duration-1000 flex items-center justify-center text-white font-bold text-xs overflow-hidden';
            loveMeterElement.textContent = this.loveMeter + '% 😢';
            loveStatusElement.textContent = 'Waduh, Embul mulai lupa sama Ayang nih!';
            loveStatusElement.className = 'text-lg font-semibold text-red-600';
        } else {
            loveMeterElement.className = 'bg-gradient-to-r from-gray-500 to-gray-700 h-6 rounded-full transition-all duration-1000 flex items-center justify-center text-white font-bold text-xs overflow-hidden';
            loveMeterElement.textContent = this.loveMeter + '% 💔';
            loveStatusElement.textContent = 'Embul udah nggak sayang sama Ayang lagi! 😭';
            loveStatusElement.className = 'text-lg font-semibold text-gray-600';
        }
    }
    
    showResults() {
        // Save result to localStorage
        this.markQuizCompleted(this.score, this.loveMeter);
        
        // Hide quiz container
        document.getElementById('quiz-container').style.display = 'none';
        
        // Show results
        const resultsElement = document.getElementById('quiz-results');
        resultsElement.classList.remove('hidden');
        
        const resultIcon = document.getElementById('result-icon');
        const resultTitle = document.getElementById('result-title');
        const resultMessage = document.getElementById('result-message');
        
        // Determine result based on score and love meter
        if (this.score === 9 && this.loveMeter === 100) {
            resultIcon.textContent = '👑💕';
            resultTitle.textContent = 'Perfect Love!';
            resultTitle.className = 'text-4xl font-bold font-display mb-4 text-pink-600';
            resultMessage.innerHTML = `
                <span class="text-pink-600">Embul adalah pacar terbaik di dunia!</span><br>
                Semua jawaban benar dan cinta masih 100%! Ayang bangga banget punya Embul! 
                Kamu bener-bener ingat semua momen spesial kita. I love you so much! 💕✨<br><br>
                <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                    <p class="text-pink-700 font-semibold">💕 Ingin mengulang quiz?</p>
                    <p class="text-sm text-pink-600">
                        Kunci reset ada di <strong>Ayang</strong> ya sayang! 🗝️<br>
                        Quiz ini cuma bisa diambil sekali, tapi Ayang bisa reset kalau mau coba lagi 😊
                    </p>
                </div>
            `;
        } else if (this.score >= 7) {
            resultIcon.textContent = '😍💖';
            resultTitle.textContent = 'Great Love!';
            resultTitle.className = 'text-4xl font-bold font-display mb-4 text-purple-600';
            resultMessage.innerHTML = `
                <span class="text-purple-600">Embul masih sayang banget sama Ayang!</span><br>
                Score: ${this.score}/${this.totalQuestions} - Love Meter: ${this.loveMeter}%<br>
                Walaupun ada yang lupa dikit, tapi Embul masih ingat yang penting-penting. 
                Ayang tetap sayang sama Embul! 💕<br><br>
                <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                    <p class="text-pink-700 font-semibold">💕 Ingin mengulang quiz?</p>
                    <p class="text-sm text-pink-600">
                        Kunci reset ada di <strong>Ayang</strong> ya sayang! 🗝️<br>
                        Quiz ini cuma bisa diambil sekali, tapi Ayang bisa reset kalau mau coba lagi 😊
                    </p>
                </div>
            `;
        } else if (this.score >= 4) {
            resultIcon.textContent = '😅💛';
            resultTitle.textContent = 'Need More Love!';
            resultTitle.className = 'text-4xl font-bold font-display mb-4 text-orange-600';
            resultMessage.innerHTML = `
                <span class="text-orange-600">Embul mulai lupa nih sama Ayang...</span><br>
                Score: ${this.score}/${this.totalQuestions} - Love Meter: ${this.loveMeter}%<br>
                Kayaknya Embul perlu lebih perhatian sama momen-momen kita deh. 
                Yuk lebih fokus sama relationship kita! 💛<br><br>
                <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                    <p class="text-pink-700 font-semibold">💕 Ingin mengulang quiz?</p>
                    <p class="text-sm text-pink-600">
                        Kunci reset ada di <strong>Ayang</strong> ya sayang! 🗝️<br>
                        Quiz ini cuma bisa diambil sekali, tapi Ayang bisa reset kalau mau coba lagi 😊
                    </p>
                </div>
            `;
        } else {
            resultIcon.textContent = '💔😢';
            resultTitle.textContent = 'Love Crisis!';
            resultTitle.className = 'text-4xl font-bold font-display mb-4 text-red-600';
            resultMessage.innerHTML = `
                <span class="text-red-600">Embul udah lupa banget sama Ayang! 😭</span><br>
                Score: ${this.score}/${this.totalQuestions} - Love Meter: ${this.loveMeter}%<br>
                Ini sih kebangetan banget! Masa momen-momen penting kita dilupain? 
                Ayang sedih banget nih... 💔<br><br>
                <div class="bg-pink-50 p-4 rounded-lg border border-pink-200 mt-4">
                    <p class="text-pink-700 font-semibold">💕 Ingin mengulang quiz?</p>
                    <p class="text-sm text-pink-600">
                        Kunci reset ada di <strong>Ayang</strong> ya sayang! 🗝️<br>
                        Quiz ini cuma bisa diambil sekali, tapi Ayang bisa reset kalau mau coba lagi 😊
                    </p>
                </div>
            `;
        }
        
        // Scroll to results
        resultsElement.scrollIntoView({ behavior: 'smooth' });
        
        // Add confetti or sad effect based on result
        if (this.score >= 7) {
            setTimeout(() => this.createConfetti(), 500);
        } else {
            setTimeout(() => this.createSadEffect(), 500);
        }
    }
    
    createHeartExplosion() {
        const hearts = ['💕', '💖', '💗', '💝', '💞'];
        
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.className = 'floating-heart';
            heart.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: ${Math.random() * window.innerHeight}px;
                font-size: 24px;
                pointer-events: none;
                z-index: 9999;
                animation: heartFloat 2s ease-out forwards;
            `;
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 2000);
        }
    }
    
    createSadEffect() {
        const sadEmojis = ['💔', '😢', '😭', '😞', '💧'];
        
        for (let i = 0; i < 10; i++) {
            const sad = document.createElement('div');
            sad.textContent = sadEmojis[Math.floor(Math.random() * sadEmojis.length)];
            sad.className = 'floating-sad';
            sad.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: ${Math.random() * window.innerHeight}px;
                font-size: 20px;
                pointer-events: none;
                z-index: 9999;
                animation: sadFloat 3s ease-out forwards;
            `;
            
            document.body.appendChild(sad);
            
            setTimeout(() => {
                if (sad.parentNode) {
                    sad.parentNode.removeChild(sad);
                }
            }, 3000);
        }
    }
    
    createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: -10px;
                width: 10px;
                height: 10px;
                background-color: ${colors[Math.floor(Math.random() * colors.length)]};
                pointer-events: none;
                z-index: 9999;
                animation: confettiFall ${Math.random() * 3 + 2}s ease-out forwards;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }
    }
    
    showResetKeyModal() {
        const modal = document.getElementById('reset-key-modal');
        const input = document.getElementById('reset-key-input');
        
        if (modal) {
            modal.checked = true;
        }
        
        // Focus input setelah modal terbuka
        setTimeout(() => {
            if (input) {
                input.focus();
            }
        }, 100);
        
        // Add enter key listener
        if (input && !input.dataset.listenerAdded) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleResetKey();
                }
            });
            input.dataset.listenerAdded = 'true';
        }
    }
    
    hideResetKeyModal() {
        const modal = document.getElementById('reset-key-modal');
        if (modal) {
            modal.checked = false;
        }
        // Clear input and error
        const input = document.getElementById('reset-key-input');
        const error = document.getElementById('reset-key-error');
        if (input) input.value = '';
        if (error) error.classList.add('hidden');
    }
    
    handleResetKey() {
        const input = document.getElementById('reset-key-input');
        const error = document.getElementById('reset-key-error');
        const resetKey = input.value.trim();
        
        // Check if key is correct
        if (resetKey === 'fachri_loves_embul_forever') {
            // Clear quiz data and progress
            localStorage.removeItem(this.storageKey);
            localStorage.removeItem(this.storageKey + '_progress');
            
            // Hide modal
            this.hideResetKeyModal();
            
            // Show success message and reload
            this.showResetSuccess();
        } else {
            // Show error
            error.textContent = '❌ Kunci reset salah! Minta yang benar ke Ayang ya 😊';
            error.classList.remove('hidden');
        }
    }
    
    showResetSuccess() {
        // Show success alert
        const quizHeader = document.querySelector('.text-center.mb-12');
        quizHeader.innerHTML = `
            <div class="alert alert-success shadow-lg max-w-2xl mx-auto mb-6 animate__animated animate__bounceIn">
                <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                    <h3 class="font-bold">✨ Quiz Berhasil Direset! ✨</h3>
                    <div class="text-xs">Halaman akan dimuat ulang dalam 2 detik... 💕</div>
                </div>
            </div>
        `;
        
        // Reload page after 2 seconds
        setTimeout(() => {
            window.location.reload();
        }, 2000);
    }
}

// Note: Quiz reset bisa dilakukan dengan 2 cara:
// 1. Form di halaman (tombol "Masukkan Kunci Reset") - User friendly
// 2. URL secret: quiz.html?reset_bubu_dudu_secret_ayang_embul_2025=fachri_loves_embul_forever
// Kunci reset: fachri_loves_embul_forever

// CSS Animations
const style = document.createElement('style');
style.textContent = `
    @keyframes heartFloat {
        0% {
            transform: translateY(0) scale(0);
            opacity: 1;
        }
        50% {
            transform: translateY(-100px) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-200px) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes sadFloat {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(200px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(${window.innerHeight + 100}px) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize quiz when DOM is loaded
let loveQuiz; // Global variable untuk akses dari HTML
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM loaded, initializing quiz...');
    loveQuiz = new LoveQuiz();
});

