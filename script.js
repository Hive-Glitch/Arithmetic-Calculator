document.addEventListener('DOMContentLoaded', () => {
    
    const firstNumberInput = document.getElementById('firstNumber');
    const secondNumberInput = document.getElementById('secondNumber');
    const totalInput = document.getElementById('total');
    const opButtons = document.querySelectorAll('.op-button');
    const clearButton = document.getElementById('clearBtn');

    function calculate(operation) {
        
        const num1 = parseFloat(firstNumberInput.value || 0);
        const num2 = parseFloat(secondNumberInput.value || 0);
        let result = NaN;

        switch (operation) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
                if (num2 === 0) {
                    totalInput.value = "Error: Division by zero";
                    return; 
                }
                result = num1 / num2;
                break;
        }

        if (isNaN(result) || !isFinite(result)) {
            totalInput.value = "Invalid Input";
        } else {
            
            const limitedResult = parseFloat(result.toFixed(16));
            
            totalInput.value = limitedResult;
        }
    }

    opButtons.forEach(button => {
        button.addEventListener('click', () => {
            const operation = button.getAttribute('data-op');
            calculate(operation);
        });
    });

    clearButton.addEventListener('click', () => {
        firstNumberInput.value = '';
        secondNumberInput.value = '';
        totalInput.value = '';
        firstNumberInput.focus(); 
    });
    
    firstNumberInput.focus();
});