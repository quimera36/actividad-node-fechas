import chalk from 'chalk';
import dayjs from 'dayjs';

const fechaActual = dayjs().format('DD/MM/YYYY HH:mm:ss');

console.log(`Fecha y hora actual: ${fechaActual}`);

console.log(chalk.green('Bienvenido a Node.js'));

console.log(chalk.yellow(`Hoy es ${fechaActual}`));