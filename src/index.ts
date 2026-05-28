import input from "@inquirer/input";

async function main() {
  const name = await input({ message: "What's your name?" });
  console.log(`Hello ${name}!`);
}

main();
