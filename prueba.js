function mostrarResultado(texto) {
    const salida = document.getElementById('resultado');
    salida.textContent = texto;
}

function ejercicio1() {
    const edad1 = 20;
    return edad1 >= 18 ? 'Es mayor de edad' : 'No es mayor de edad';
}

function ejercicio2() {
    const nota = 5;
    return nota >= 6 ? 'Aprobado' : 'Desaprobado';
}

function ejercicio3() {
    const usuario = 'admin';
    const password = '1234';

    if (usuario === 'admin') {
        return password === '1234' ? 'Acceso concedido' : 'Acceso denegado';
    }
    return 'Acceso denegado';
}

function ejercicio4() {
    const numero = 7;
    return numero % 2 === 0 ? 'Par' : 'Impar';
}

function ejercicio5() {
    const dia = 2;
    switch (dia) {
        case 1:
            return 'Lunes';
        case 2:
            return 'Martes';
        case 3:
            return 'Miércoles';
        default:
            return 'Otro día';
    }
}

function ejercicio6() {
    const edad2 = 16;
    const esMayor = edad2 >= 18;
    return `¿Mayor de edad? ${esMayor}`;
}

function ejecutarEjercicio(numero) {
    switch (numero) {
        case 1:
            return ejercicio1();
        case 2:
            return ejercicio2();
        case 3:
            return ejercicio3();
        case 4:
            return ejercicio4();
        case 5:
            return ejercicio5();
        case 6:
            return ejercicio6();
        default:
            return 'Ejercicio no válido';
    }
}

function mostrarPestanaActiva(tab) {
    const botones = document.querySelectorAll('.tabs button');
    const paneles = document.querySelectorAll('.tab-panel');

    botones.forEach(boton => {
        boton.classList.toggle('active', boton.dataset.tab === tab);
    });

    paneles.forEach(panel => {
        panel.classList.toggle('active', panel.id === `tab-${tab}`);
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const botones = document.querySelectorAll('.tabs button');
    botones.forEach(boton => {
        boton.addEventListener('click', () => {
            mostrarPestanaActiva(boton.dataset.tab);
        });
    });

    for (let i = 1; i <= 6; i++) {
        const runBoton = document.getElementById(`run-${i}`);
        if (runBoton) {
            runBoton.addEventListener('click', () => {
                mostrarResultado(ejecutarEjercicio(i));
            });
        }
    }

    mostrarResultado('Haz clic en un ejercicio para ver el resultado aquí.');
});
