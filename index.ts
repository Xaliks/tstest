import { readdirSync } from "node:fs";

console.log("Всё работает!");

console.log("Файлы в текущей папке:", readdirSync("."))
