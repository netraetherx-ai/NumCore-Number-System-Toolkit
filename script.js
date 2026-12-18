
// ======================================
// NumCore - NUMBER SYSTEM TOOLKIT
// CUSTOM BASE SUPPORT: 2 TO 36
// COMPLETE JAVASCRIPT
// ======================================


// ======================================
// COMMON FUNCTIONS
// ======================================

function convertToDecimal(value, base) {

    value = String(value).trim();

    if (!value) {
        throw new Error("Please enter a number.");
    }

    if (!Number.isInteger(base) || base < 2 || base > 36) {
        throw new Error("Base must be between 2 and 36.");
    }

    const negative = value.startsWith("-");
    const positive = value.startsWith("+");

    const digits = (negative || positive) ? value.slice(1) : value;

    if (!digits) {
        throw new Error("Invalid number.");
    }

    const validDigits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let decimal = 0n;

    for (const character of digits.toUpperCase()) {

        const digit = validDigits.indexOf(character);

        if (digit === -1 || digit >= base) {
            throw new Error("Invalid number for base " + base + ".");
        }

        decimal = decimal * BigInt(base) + BigInt(digit);

    }

    return negative ? -decimal : decimal;

}


function formatBase(number, base) {

    if (!Number.isInteger(base) || base < 2 || base > 36) {
        throw new Error("Base must be between 2 and 36.");
    }

    return number.toString(base).toUpperCase();

}


function showError(element, message) {

    if (element) {
        element.textContent = message;
    }

}


function getElement(id) {

    return document.getElementById(id);

}


// ======================================
// CONVERSION HISTORY
// ======================================

function getHistory() {

    try {

        const history = JSON.parse(
            localStorage.getItem("NumCoreHistory") || "[]"
        );

        return Array.isArray(history) ? history : [];

    } catch (error) {

        return [];

    }

}


function saveConversion(entry) {

    try {

        let history = getHistory();

        history.unshift(entry);

        history = history.slice(0, 20);

        localStorage.setItem(
            "NumCoreHistory",
            JSON.stringify(history)
        );

        let total = Number(
            localStorage.getItem("NumCoreTotalConversions") || 0
        );

        total++;

        localStorage.setItem(
            "NumCoreTotalConversions",
            total
        );

        displayHistory();

        updateDashboardStats();

    } catch (error) {

        console.error("Unable to save conversion history:", error);

    }

}


function displayHistory() {

    const historyList = getElement("historyList");

    if (!historyList) return;

    const history = getHistory();

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.textContent = "No conversion history yet.";

        return;

    }

    history.forEach(item => {

        const paragraph = document.createElement("p");

        paragraph.textContent = item;

        historyList.appendChild(paragraph);

    });

}


displayHistory();


const clearHistoryBtn = getElement("clearHistoryBtn");

if (clearHistoryBtn) {

    clearHistoryBtn.addEventListener("click", function () {

        try {

            localStorage.removeItem("NumCoreHistory");

            displayHistory();

            updateDashboardStats();

        } catch (error) {

            alert("Unable to clear history.");

        }

    });

}


// ======================================
// EXPORT HISTORY
// ======================================

const exportHistoryBtn = getElement("exportHistoryBtn");

if (exportHistoryBtn) {

    exportHistoryBtn.addEventListener("click", function () {

        const history = getHistory();

        if (history.length === 0) {

            alert("No conversion history to export!");

            return;

        }

        const content = history
            .map((item, index) => `${index + 1}. ${item}`)
            .join("\n");

        const file = new Blob([content], {
            type: "text/plain"
        });

        const url = URL.createObjectURL(file);

        const link = document.createElement("a");

        link.href = url;

        link.download = "NumCore-Conversion-History.txt";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

    });

}


// ======================================
// BASE CONVERTER
// ======================================

const convertBtn = getElement("convertBtn");

if (convertBtn) {

    convertBtn.addEventListener("click", function () {

        const input = getElement("numberInput").value;

        const inputBase = Number(
            getElement("baseSelect").value
        );

        const outputBase = Number(
            getElement("outputBaseSelect").value
        );

        const result = getElement("result");

        const steps = getElement("steps");

        try {

            if (!input.trim()) {
                throw new Error("Please enter a number.");
            }

            if (
                !Number.isInteger(outputBase) ||
                outputBase < 2 ||
                outputBase > 36
            ) {
                throw new Error("Output base must be between 2 and 36.");
            }

            const decimal = convertToDecimal(input, inputBase);

            const converted = formatBase(decimal, outputBase);

            result.textContent = "Result: " + converted;

            steps.textContent =
                "Input: " + input +
                "\nInput Base: " + inputBase +
                "\nDecimal value: " + decimal +
                "\nConverted value: " + converted +
                "\nOutput Base: " + outputBase;

            saveConversion(
                input + " (Base " + inputBase + ") → " +
                converted + " (Base " + outputBase + ")"
            );

        } catch (error) {

            showError(result, error.message);

            if (steps) {
                steps.textContent = "";
            }

        }

    });

}


// ======================================
// NUMBER SYSTEM CALCULATOR
// ======================================

const calculateBtn = getElement("calculateBtn");

if (calculateBtn) {

    calculateBtn.addEventListener("click", function () {

        const first = getElement("firstNumber").value;

        const second = getElement("secondNumber").value;

        const base = Number(
            getElement("calculatorBase").value
        );

        const operation = getElement("operation").value;

        const output = getElement("calculatorResult");

        try {

            if (!first.trim() || !second.trim()) {
                throw new Error("Please enter both numbers.");
            }

            if (!Number.isInteger(base) || base < 2 || base > 36) {
                throw new Error("Select a valid base from 2 to 36.");
            }

            const a = convertToDecimal(first, base);

            const b = convertToDecimal(second, base);

            let answer;

            switch (operation) {

                case "+":
                    answer = a + b;
                    break;

                case "-":
                    answer = a - b;
                    break;

                case "*":
                    answer = a * b;
                    break;

                case "/":

                    if (b === 0n) {
                        throw new Error("Cannot divide by zero.");
                    }

                    answer = a / b;

                    break;

                default:
                    throw new Error("Invalid operation.");

            }

            const baseResult = formatBase(answer, base);

            output.innerHTML = "";

            const heading = document.createElement("h2");
            heading.textContent = "Calculation Result";

            const resultValue = document.createElement("p");

            resultValue.textContent = baseResult;

            resultValue.style.cssText =
                "font-size:28px;font-weight:bold;margin:15px 0;overflow-wrap:anywhere;";

            const baseInfo = document.createElement("p");

            baseInfo.textContent =
                "Result in Base " + base + ": " + baseResult;

            const decimalInfo = document.createElement("p");

            decimalInfo.textContent =
                "Decimal Equivalent: " + answer.toString();

            const operationInfo = document.createElement("p");

            operationInfo.textContent =
                first + " " + operation + " " + second +
                " (Base " + base + ")";

            output.appendChild(heading);
            output.appendChild(resultValue);
            output.appendChild(baseInfo);
            output.appendChild(decimalInfo);
            output.appendChild(operationInfo);

            saveConversion(
                first + " " + operation + " " + second +
                " (Base " + base + ") = " + baseResult
            );

        } catch (error) {

            showError(output, error.message);

        }

    });

}


// ======================================
// BINARY VISUALIZER
// ======================================

const visualizeBtn = getElement("visualizeBtn");

if (visualizeBtn) {

    visualizeBtn.addEventListener("click", function () {

        const input = getElement("decimalInput").value.trim();

        const output = getElement("binaryResult");

        try {

            if (!/^\d+$/.test(input)) {
                throw new Error("Please enter a valid non-negative integer.");
            }

            const number = BigInt(input);

            if (number > 1000000000000000000n) {
                throw new Error("Please enter a smaller number to visualize.");
            }

            const binary = number.toString(2);

            output.innerHTML = "";

            const heading = document.createElement("h3");

            heading.textContent = "Binary: " + binary;

            const container = document.createElement("div");

            for (let i = 0; i < binary.length; i++) {

                const place = binary.length - i - 1;

                const span = document.createElement("span");

                span.style.cssText =
                    "display:inline-block;padding:10px;margin:4px;" +
                    "border:1px solid #888;border-radius:5px;text-align:center;";

                span.textContent = binary[i];

                const small = document.createElement("small");

                small.textContent = " 2^" + place;

                span.appendChild(document.createElement("br"));

                span.appendChild(small);

                container.appendChild(span);

            }

            output.appendChild(heading);

            output.appendChild(container);

        } catch (error) {

            showError(output, error.message);

        }

    });

}


// ======================================
// BITWISE OPERATIONS
// ======================================

const bitwiseBtn = getElement("bitwiseBtn");

if (bitwiseBtn) {

    bitwiseBtn.addEventListener("click", function () {

        const firstInput = getElement("bitwiseFirst").value.trim();

        const secondInput = getElement("bitwiseSecond").value.trim();

        const operation = getElement("bitwiseOperation").value;

        const output = getElement("bitwiseResult");

        const a = Number(firstInput);

        const b = Number(secondInput);

        if (
            firstInput === "" ||
            secondInput === "" ||
            !Number.isInteger(a) ||
            !Number.isInteger(b) ||
            a < -2147483648 ||
            a > 2147483647 ||
            b < -2147483648 ||
            b > 2147483647
        ) {

            showError(
                output,
                "Please enter valid signed 32-bit integers."
            );

            return;

        }

        if (
            (operation === "<<" || operation === ">>") &&
            (b < 0 || b > 31)
        ) {

            showError(
                output,
                "Shift value must be between 0 and 31."
            );

            return;

        }

        let answer;

        switch (operation) {

            case "&":
                answer = a & b;
                break;

            case "|":
                answer = a | b;
                break;

            case "^":
                answer = a ^ b;
                break;

            case "~":
                answer = ~a;
                break;

            case "<<":
                answer = a << b;
                break;

            case ">>":
                answer = a >> b;
                break;

            default:

                showError(output, "Invalid operation.");

                return;

        }

        output.textContent =
            "Decimal Result: " + answer +
            " | Binary Result: " + (answer >>> 0).toString(2);

    });

}


// ======================================
// ASCII / TEXT CONVERTER
// ======================================

const asciiBtn = getElement("asciiBtn");

if (asciiBtn) {

    asciiBtn.addEventListener("click", function () {

        const input = getElement("asciiInput").value;

        const output = getElement("asciiResult");

        output.innerHTML = "";

        if (!input) {

            showError(output, "Please enter some text.");

            return;

        }

        Array.from(input).forEach(character => {

            const code = character.codePointAt(0);

            const paragraph = document.createElement("p");

            paragraph.textContent =
                "Character: " +
                (character === " " ? "Space" : character) +
                " | Decimal: " + code +
                " | Binary: " + code.toString(2) +
                " | Hexadecimal: " + code.toString(16).toUpperCase();

            output.appendChild(paragraph);

        });

    });

}


// ======================================
// MEMORY SIMULATOR
// ======================================

const memoryBtn = getElement("memoryBtn");

if (memoryBtn) {

    memoryBtn.addEventListener("click", function () {

        const input = getElement("memoryInput").value.trim();

        const bits = Number(
            getElement("memorySize").value
        );

        const type = getElement("memoryType").value;

        const result = getElement("memoryResult");

        const overflow = getElement("overflowResult");

        try {

            if (!/^[+-]?\d+$/.test(input)) {
                throw new Error("Please enter a valid integer.");
            }

            if (![8, 16, 32, 64].includes(bits)) {
                throw new Error("Invalid memory size.");
            }

            if (!["signed", "unsigned"].includes(type)) {
                throw new Error("Invalid memory type.");
            }

            const number = BigInt(input);

            const unsignedValue = BigInt.asUintN(bits, number);

            const signedValue = BigInt.asIntN(bits, number);

            let min;
            let max;

            if (type === "unsigned") {

                min = 0n;

                max = (1n << BigInt(bits)) - 1n;

            } else {

                min = -(1n << BigInt(bits - 1));

                max = (1n << BigInt(bits - 1)) - 1n;

            }

            const hasOverflow =
                number < min || number > max;

            const storedValue =
                type === "unsigned" ? unsignedValue : signedValue;

            result.textContent =
                "Stored value: " + storedValue +
                "\nBinary: " + formatBase(unsignedValue, 2);

            overflow.textContent = hasOverflow
                ? "Overflow detected! The value is outside the selected " +
                  bits + "-bit " + type + " range."
                : "No overflow! The value fits in the selected memory size.";

        } catch (error) {

            showError(result, error.message);

            overflow.textContent = "";

        }

    });

}


// ======================================
// NUMBER SYSTEM QUIZ
// 20 QUESTIONS
// ======================================

const quizQuestions = [

    // BINARY NUMBER SYSTEM

    {
        question: "What is the binary equivalent of decimal 10?",
        options: ["1010", "1001", "1110", "1100"],
        answer: "1010"
    },

    {
        question: "What is the decimal equivalent of binary 101?",
        options: ["4", "5", "6", "7"],
        answer: "5"
    },

    {
        question: "How many digits are used in the binary number system?",
        options: ["2", "8", "10", "16"],
        answer: "2"
    },

    {
        question: "What is the binary equivalent of decimal 25?",
        options: ["11001", "10101", "11100", "10011"],
        answer: "11001"
    },

    {
        question: "What is the decimal equivalent of binary 1101?",
        options: ["11", "12", "13", "14"],
        answer: "13"
    },


    // DECIMAL AND OCTAL NUMBER SYSTEMS

    {
        question: "Which number system uses base 8?",
        options: ["Binary", "Decimal", "Octal", "Hexadecimal"],
        answer: "Octal"
    },

    {
        question: "What is the decimal equivalent of octal 17?",
        options: ["13", "14", "15", "16"],
        answer: "15"
    },

    {
        question: "What is the octal equivalent of decimal 64?",
        options: ["80", "100", "110", "120"],
        answer: "100"
    },

    {
        question: "What is the decimal equivalent of binary 10000?",
        options: ["8", "12", "16", "20"],
        answer: "16"
    },


    // HEXADECIMAL NUMBER SYSTEM

    {
        question: "What is the hexadecimal equivalent of decimal 15?",
        options: ["A", "B", "E", "F"],
        answer: "F"
    },

    {
        question: "What is the decimal value of hexadecimal A?",
        options: ["8", "9", "10", "11"],
        answer: "10"
    },

    {
        question: "Which digits are used in the hexadecimal number system?",
        options: [
            "0 to 7",
            "0 to 9",
            "0 to 9 and A to F",
            "0 and 1 only"
        ],
        answer: "0 to 9 and A to F"
    },

    {
        question: "What is the hexadecimal equivalent of binary 1111?",
        options: ["E", "F", "10", "A"],
        answer: "F"
    },


    // BINARY ARITHMETIC AND CONVERSIONS

    {
        question: "What is the result of binary addition 1011 + 0101?",
        options: ["1110", "10000", "11000", "10101"],
        answer: "10000"
    },

    {
        question: "What is the result of binary subtraction 1100 - 0011?",
        options: ["1001", "1010", "0110", "1111"],
        answer: "1001"
    },

    {
        question: "What is the decimal equivalent of hexadecimal 1F?",
        options: ["29", "30", "31", "32"],
        answer: "31"
    },

    {
        question: "What is the value of 2 raised to the power of 5?",
        options: ["16", "24", "32", "64"],
        answer: "32"
    },


    // BITWISE OPERATIONS AND MEMORY

    {
        question: "What is the result of binary AND: 1010 AND 1100?",
        options: ["1110", "1000", "0110", "1010"],
        answer: "1000"
    },

    {
        question: "What is the result of binary OR: 1010 OR 0101?",
        options: ["0000", "1010", "1111", "1100"],
        answer: "1111"
    },

    {
        question: "What is the result of binary XOR: 1010 XOR 1100?",
        options: ["1110", "1000", "0110", "1010"],
        answer: "0110"
    }

];


const quizQuestion = getElement("quizQuestion");

if (quizQuestion) {

    let currentQuestion = 0;

    let score = 0;

    let answered = false;

    const questionNumber = getElement("questionNumber");

    const quizOptions = getElement("quizOptions");

    const quizFeedback = getElement("quizFeedback");

    const quizScore = getElement("quizScore");

    const nextQuestionBtn = getElement("nextQuestionBtn");

    const restartQuizBtn = getElement("restartQuizBtn");

    const quizProgress = getElement("quizProgress");


    function showQuestion() {

        answered = false;

        const question = quizQuestions[currentQuestion];

        questionNumber.textContent =
            "Question " + (currentQuestion + 1) +
            " of " + quizQuestions.length;

        if (quizProgress) {

            quizProgress.style.width =
                ((currentQuestion + 1) / quizQuestions.length) * 100 + "%";

        }

        quizQuestion.textContent = question.question;

        quizOptions.innerHTML = "";

        quizFeedback.textContent = "";

        question.options.forEach(option => {

            const button = document.createElement("button");

            button.textContent = option;

            button.type = "button";

            button.addEventListener("click", function () {

                checkAnswer(option, button);

            });

            quizOptions.appendChild(button);

        });

        quizScore.textContent = "Score: " + score;

        nextQuestionBtn.style.display = "inline-block";

        nextQuestionBtn.disabled = true;

        restartQuizBtn.style.display = "none";

    }


    function checkAnswer(selectedAnswer, selectedButton) {

        if (answered) return;

        answered = true;

        const correctAnswer =
            quizQuestions[currentQuestion].answer;

        const buttons =
            quizOptions.querySelectorAll("button");

        if (selectedAnswer === correctAnswer) {

            score++;

            selectedButton.classList.add("correct");

            quizFeedback.textContent = "Correct answer!";

        } else {

            selectedButton.classList.add("wrong");

            buttons.forEach(button => {

                if (button.textContent === correctAnswer) {
                    button.classList.add("correct");
                }

            });

            quizFeedback.textContent =
                "Incorrect! Correct answer: " + correctAnswer;

        }

        quizScore.textContent = "Score: " + score;

        nextQuestionBtn.disabled = false;

        buttons.forEach(button => {
            button.disabled = true;
        });

    }


    function finishQuiz() {

        questionNumber.textContent = "Quiz Completed!";

        quizQuestion.textContent =
            "You completed all " + quizQuestions.length + " questions.";

        quizOptions.innerHTML = "";

        quizFeedback.textContent =
            "Your final score is " + score +
            " out of " + quizQuestions.length + ".";

        quizScore.textContent =
            "Final Score: " + score + " / " + quizQuestions.length;

        nextQuestionBtn.style.display = "none";

        restartQuizBtn.style.display = "inline-block";

        if (quizProgress) {
            quizProgress.style.width = "100%";
        }

    }


    nextQuestionBtn.addEventListener("click", function () {

        if (!answered) return;

        if (currentQuestion < quizQuestions.length - 1) {

            currentQuestion++;

            showQuestion();

        } else {

            finishQuiz();

        }

    });


    restartQuizBtn.addEventListener("click", function () {

        currentQuestion = 0;

        score = 0;

        answered = false;

        showQuestion();

    });


    showQuestion();

}


// ======================================
// DARK MODE / LIGHT MODE
// ======================================

const themeToggle = getElement("themeToggle");


function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    if (themeToggle) {

        themeToggle.textContent = isLight
            ? "🌙 Dark Mode"
            : "☀️ Light Mode";

    }

    try {

        localStorage.setItem(
            "NumCoreTheme",
            isLight ? "light" : "dark"
        );

    } catch (error) {

        console.warn("Unable to save theme preference.");

    }

}


let savedTheme = "dark";

try {

    savedTheme = localStorage.getItem("NumCoreTheme") || "dark";

} catch (error) {

    console.warn("Unable to load saved theme.");

}

applyTheme(savedTheme);


if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const isLight =
            document.body.classList.contains("light-mode");

        applyTheme(isLight ? "dark" : "light");

    });

}


// ======================================
// DASHBOARD STATISTICS
// ======================================

function updateDashboardStats() {

    const totalConversions = getElement("totalConversions");

    const savedConversions = getElement("savedConversions");

    const availableTools = getElement("availableTools");

    const totalQuestions = getElement("totalQuestions");


    if (totalConversions) {

        totalConversions.textContent =
            localStorage.getItem("NumCoreTotalConversions") || 0;

    }

    if (savedConversions) {

        savedConversions.textContent =
            getHistory().length;

    }

    if (availableTools) {

        availableTools.textContent = 8;

    }

    if (totalQuestions) {

        totalQuestions.textContent = quizQuestions.length;

    }

}


updateDashboardStats();


// ======================================
// END OF NumCore JAVASCRIPT
// ======================================
