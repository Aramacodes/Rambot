require("dotenv").config()
const Rambot = require("./app/Rambot")

const token = process.env.TELEGRAM_TOKEN
const options = {
    polling: true
}

console.log("Starting Rambot...")
const rambot = new Rambot(token, options)

const main = () => {
    console.log("Checking feature...")
    rambot.getGreetings()
    rambot.getFollow()
    rambot.getQuote()
    rambot.getNews()
    rambot.getHelp()
    console.log("Feature is ready now!")
}

main()
console.log("Bot is ready now!")