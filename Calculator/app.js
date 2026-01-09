class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.buttons = document.querySelectorAll('.btn');
        this.init();
    }
    
    init() {
        this.buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const value = e.target.dataset.value;
                this.handleInput(value);
            });
        });
        
        
        document.addEventListener('keydown', (e) => {
            this.handleKeyboard(e.key);
        });
    }
    
    handleInput(value) {
        switch(value) {
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.deleteLast();
                break;
            case 'equals':
                this.calculate();
                break;
            default:
                this.append(value);
        }
    }
    
    handleKeyboard(key) {
        if (key >= '0' && key <= '9' || key === '.') {
            this.append(key);
        } else if (['+', '-', '*', '/'].includes(key)) {
            this.append(key === '*' ? '×' : key);
        } else if (key === 'Enter' || key === '=') {
            this.calculate();
        } else if (key === 'Escape' || key === 'c' || key === 'C') {
            this.clear();
        } else if (key === 'Backspace') {
            this.deleteLast();
        }
    }
    
    append(value) {
        if (this.display.value === 'Error') {
            this.clear();
        }
        this.display.value += value;
    }
    
    clear() {
        this.display.value = '';
    }
    
    deleteLast() {
        this.display.value = this.display.value.slice(0, -1);
    }
    
    calculate() {
        try {
            let expression = this.display.value.replace('×', '*');
            let result = eval(expression);
            
        
            if (!isFinite(result)) {
                throw new Error('Error');
            }
            
            this.display.value = result;
        } catch {
            this.display.value = 'Error';
        }
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
