function convertToCelsius(fahrenheit) {
  const celsius = ((fahrenheit - 32) * 5) / 9;
  return celsius;
}

function describeTemperature(fahrenheit) {
  const fNumber = Number(fahrenheit);
  console.log(fNumber);
  if (Number.isNaN(fNumber)) return "Please enter a number!";
  const celsius = convertToCelsius(fNumber);

  if (celsius < 0) {
    return `${celsius.toFixed(
      2
    )} C is ${fahrenheit} F and your nose is liable to freeze off!`;
  } else if (celsius < 10) {
    return `${celsius.toFixed(2)} C is ${fahrenheit} F so bundle up!`;
  } else if (celsius < 20) {
    return `${celsius.toFixed(
      2
    )} C is ${fahrenheit} F looks like a pretty nice day!`;
  } else if (celsius < 30) {
    return `${celsius.toFixed(
      2
    )} C is ${fahrenheit} F. It's going to be a hot one!`;
  } else
    return `${celsius.toFixed(
      2
    )} C is ${fahrenheit} F - it's like a sauna out there!`;
}

const tempPrompt = prompt("Please enter a temperature in Fahrenheit");
const description = describeTemperature(tempPrompt);
alert(description);
