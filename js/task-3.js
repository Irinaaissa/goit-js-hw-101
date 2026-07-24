function multiply(x, y, z) {
	const product = x * y * z;
  // Повертаємо результат виразу множення
  return product;
}

// Результат роботи функції можна зберегти у змінну
const result = multiply(2, 3, 5);
console.log(result); // 30

//Щоб уникнути оголошення зайвої змінної в тілі функції, можна відразу ж повертати результат виразу.
function multi(x, y, z) {
  return x * y * z;
}

const resulta = multi(2, 3, 5);
console.log(`Age ${resulta}`); // 30
