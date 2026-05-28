const TelegramBot = require("node-telegram-bot-api");
const commands = require("../libs/commands")
const { helpText, invalidCommand } = require("../libs/constant")

class Rambot extends TelegramBot {
    constructor(token, options) {
        super(token, options);
        this.on("message", (data) => {
            console.log(`Invalid command executed by ${data.from.username} => ${data.text}`)
            const isInCommand = Object.values(commands).some
            (keyword => keyword.test(data.text))

            if(!isInCommand){
                this.sendMessage(data.from.id, invalidCommand, {
                reply_markup: {
                    inline_keyboard: [
                        [
                            {
                                text: "Panduan pengguna",
                                callback_data: "go_to_help"
                            }
                        ]
                    ]
                }
            })
        }
    })
    this.on("callback_query", (callback) => {
        const callbackName = callback.data
        if(callbackName == "go_to_help"){
            this.sendMessage(callback.from.id, helpText)
        }
    })
}
    downloadImage(url) {
    const https = require('https')
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            console.log("Status:", res.statusCode)
            console.log("Content-Type:", res.headers['content-type']) // ← ini penting
            const chunks = []
            res.on('data', (chunk) => chunks.push(chunk))
            res.on('end', () => resolve(Buffer.concat(chunks)))
            res.on('error', reject)
        }).on('error', reject)
    })}
    getGreetings() {
        this.onText(commands.halo, (data) => {
            console.log(`getGreetings executed by ${data.from.username}`)
            this.sendMessage(data.from.id, "Halo juga!");
    });
    }
    getFollow() {
        this.onText(commands.follow, (data, after) => {
            console.log(`getFollow executed by ${data.from.username}`)
            this.sendMessage(data.from.id, after[1]);
    });
    }
    getQuote() {
        this.onText(commands.quote, async (data) => {
            console.log(`getQuote executed by ${data.from.username}`)
            const quoteEndpoint = "https://api.kanye.rest/";

            try {
                const apiCall = await fetch(quoteEndpoint);
                const response = await apiCall.json();

                this.sendMessage(data.from.id, `Kata-kata hari ini: ${response.quote}`);
            }catch (error) {
                console.error(error);
                bot.sendMessage(data.from.id, "Maaf, silahkan ulangi lagi.");
            }
        });
    }
    getNews(){
        this.onText(commands.news, async (data) => {
            console.log(`getNews executed by ${data.from.username}`)
            const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"
            this.sendMessage(data.chat.id, "Mohon tunggu sebentar...")
        
            try {
                const apiCall = await fetch(newsEndpoint)
                const response = await apiCall.json()
                const maxNews = 4
                for (let i = 0; i < maxNews; i++) {
                    const news = response.posts[i]
                    const { title, image, headline } = news
                    const caption = `📰 *${title}*\n\n${headline}`
        
                    try {
                        const imageBuffer = await this.downloadImage(image)
                        await this.sendPhoto(data.chat.id, imageBuffer, {
                            caption,
                            parse_mode: 'Markdown'
                        })
                    } catch (photoError) {
                        console.error("Gagal kirim foto:", photoError.message)
                        this.sendMessage(data.chat.id, caption, { parse_mode: 'Markdown' })
                    }
                }
            } catch (error) {
                console.error(error)
                this.sendMessage(data.chat.id, "❌ Gagal mengambil berita.")
            }
        })
    }
    getHelp(){
        this.onText(commands.help, async (data) => {
            const botProfile = await this.getMe()
            this.sendMessage(data.from.id, helpText)
        })
    }
}

module.exports = Rambot;
