function showEquationType(type) {
    document.getElementById('polynomialInputs').style.display = 'none';
    document.getElementById('systemInputs').style.display = 'none';
    
    document.getElementById(type + 'Inputs').style.display = 'block';
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    if (type === 'polynomial') {
        showPolyDegreeInputs(); // Reset to default view
    }
}

function showPolyDegreeInputs() {
    const polyType = document.getElementById('polyType').value;
    
    document.getElementById('linearInputs').style.display = 'none';
    document.getElementById('quadraticInputs').style.display = 'none';
    document.getElementById('higherDegreeInputs').style.display = 'none';
    
    switch(polyType) {
        case 'linear':
            document.getElementById('linearInputs').style.display = 'block';
            break;
        case 'quadratic':
            document.getElementById('quadraticInputs').style.display = 'block';
            break;
        case 'higher':
            document.getElementById('higherDegreeInputs').style.display = 'block';
            break;
    }
}

function generatePolynomialInputs() {
    const degree = Math.min(Math.max(parseInt(document.getElementById('polyDegree').value) || 0, 3), 10);
    const container = document.getElementById('coefficientInputs');
    container.innerHTML = '';

    for (let i = degree; i >= 0; i--) {
        const div = document.createElement('div');
        div.className = 'form-group';
        
        const label = document.createElement('label');
        label.textContent = i === 0 ? 'Constant term' : `Coefficient of x^${i}`;
        
        const input = document.createElement('input');
        input.type = 'number';
        input.id = `poly${i}`;
        input.placeholder = `Enter coefficient`;

        div.appendChild(label);
        div.appendChild(input);
        container.appendChild(div);
    }
}

function solveEquation() {
    const activeTab = document.querySelector('.tab-btn.active').textContent.toLowerCase();
    let solution = '';

    if (activeTab === 'polynomial') {
        const polyType = document.getElementById('polyType').value;
        switch(polyType) {
            case 'linear':
                const a = parseFloat(document.getElementById('linearA').value);
                const b = parseFloat(document.getElementById('linearB').value);
                solution = solveLinear(a, b);
                break;
            
            case 'quadratic':
                const qa = parseFloat(document.getElementById('quadraticA').value);
                const qb = parseFloat(document.getElementById('quadraticB').value);
                const qc = parseFloat(document.getElementById('quadraticC').value);
                solution = solveQuadratic(qa, qb, qc);
                break;
            
            case 'higher':
                const degree = parseInt(document.getElementById('polyDegree').value);
                let coefficients = [];
                for (let i = degree; i >= 0; i--) {
                    coefficients.push(parseFloat(document.getElementById(`poly${i}`).value));
                }
                solution = solvePolynomial(coefficients);
                break;
        }
    } else if (activeTab === 'system') {
        const a1 = parseFloat(document.getElementById('a1').value);
        const b1 = parseFloat(document.getElementById('b1').value);
        const c1 = parseFloat(document.getElementById('c1').value);
        const a2 = parseFloat(document.getElementById('a2').value);
        const b2 = parseFloat(document.getElementById('b2').value);
        const c2 = parseFloat(document.getElementById('c2').value);
        solution = solveSystem(a1, b1, c1, a2, b2, c2);
    }

    document.getElementById('solution').textContent = solution;
}

function solveLinear(a, b) {
    if (a === 0) return "No solution (a cannot be 0)";
    return `x = ${(-b/a).toFixed(2)}`;
}

function solveQuadratic(a, b, c) {
    if (a === 0) return "Not a quadratic equation (a cannot be 0)";
    
    const discriminant = b*b - 4*a*c;
    
    if (discriminant > 0) {
        const x1 = (-b + Math.sqrt(discriminant))/(2*a);
        const x2 = (-b - Math.sqrt(discriminant))/(2*a);
        return `x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)}`;
    } else if (discriminant === 0) {
        const x = -b/(2*a);
        return `x = ${x.toFixed(2)}`;
    } else {
        const realPart = (-b/(2*a)).toFixed(2);
        const imagPart = (Math.sqrt(-discriminant)/(2*a)).toFixed(2);
        return `x₁ = ${realPart} + ${imagPart}i, x₂ = ${realPart} - ${imagPart}i`;
    }
}

function solveSystem(a1, b1, c1, a2, b2, c2) {
    const determinant = a1*b2 - a2*b1;
    
    if (determinant === 0) return "No unique solution";
    
    const x = (c1*b2 - c2*b1)/determinant;
    const y = (a1*c2 - a2*c1)/determinant;
    
    return `x = ${x.toFixed(2)}, y = ${y.toFixed(2)}`;
}

function solvePolynomial(coefficients) {
    let roots = [];
    for (let x = -100; x <= 100; x += 0.1) {
        let y = evaluatePolynomial(coefficients, x);
        if (Math.abs(y) < 0.001) {
            roots.push(parseFloat(x.toFixed(2)));
        }
    }
    
    if (roots.length === 0) return "No real roots found";
    return "x = " + [...new Set(roots)].join(" or x = ");
}

function evaluatePolynomial(coefficients, x) {
    return coefficients.reduce((sum, coeff, i) => 
        sum + coeff * Math.pow(x, coefficients.length - 1 - i), 0);
}