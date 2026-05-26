document.addEventListener('DOMContentLoaded', () => {
    // Получение всех DOM-элементов
    const viewsInput = document.getElementById('views');
    const likesInput = document.getElementById('likes');
    const commentsInput = document.getElementById('comments');
    const savesInput = document.getElementById('saves');
    const sharesInput = document.getElementById('shares');
    const followersInput = document.getElementById('followers');
    const slidesWatchedInput = document.getElementById('slides-watched');
    const slidesTotalInput = document.getElementById('slides-total');
    const minutesInput = document.getElementById('time-minutes');
    const secondsInput = document.getElementById('time-seconds');
    
    const calcButton = document.getElementById('calc-btn');
    const resultValue = document.getElementById('result-value');

    // Безопасное приведение значения инпута к числу
    const getNumericValue = (input) => {
        const value = parseFloat(input.value);
        return isNaN(value) || value < 0 ? 0 : value;
    };

    // Основная функция расчета ER
    const calculateER = () => {
        const views = getNumericValue(viewsInput);
        
        // Предотвращение деления на ноль, если просмотры не заполнены
        if (views === 0) {
            resultValue.textContent = '0.00%';
            return;
        }

        const likes = getNumericValue(likesInput);
        const comments = getNumericValue(commentsInput);
        const saves = getNumericValue(savesInput);
        const shares = getNumericValue(sharesInput);
        const followers = getNumericValue(followersInput);

        // 1. Перевод времени в секунды и расчет коэффициента
        const minutes = getNumericValue(minutesInput);
        const seconds = getNumericValue(secondsInput);
        const totalSeconds = (minutes * 60) + seconds;
        const timeCoefficient = totalSeconds / 1000;

        // 2. Расчет среднего значения просмотренных слайдов
        const slidesWatched = getNumericValue(slidesWatchedInput);
        const slidesTotal = getNumericValue(slidesTotalInput);
        
        let slidesAverageScore = 0;
        if (slidesTotal > 0) {
            slidesAverageScore = (slidesWatched / slidesTotal) * 10;
        }

        // 3. Вычисление финального ER по формуле
        const staticMetricsSum = likes + comments + saves + shares + followers + slidesAverageScore;
        const finalER = ((staticMetricsSum + timeCoefficient) / views) * 100;

        // Округление до двух знаков и вывод на экран
        resultValue.textContent = `${finalER.toFixed(2)}%`;
    };

    // Анимационный эффект микро-пульсации при клике на кнопку расчета
    const triggerPulseAnimation = () => {
        resultValue.classList.add('scale-105', 'text-purple-300');
        setTimeout(() => {
            resultValue.classList.remove('scale-105', 'text-purple-300');
        }, 150);
    };

    // Обработчик для явного нажатия кнопки
    calcButton.addEventListener('click', () => {
        calculateER();
        triggerPulseAnimation();
    });

    // Список всех инпутов для навешивания динамического слушателя
    const allInputs = [
        viewsInput, likesInput, commentsInput, savesInput, 
        sharesInput, followersInput, slidesWatchedInput, 
        slidesTotalInput, minutesInput, secondsInput
    ];

    // Мгновенный перерасчет «на лету» при изменении любого поля формы
    allInputs.forEach(input => {
        input.addEventListener('input', calculateER);
    });
});