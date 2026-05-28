const helpText = `
Selamat datang! Silahkan gunakan perintah yang tersedia
berikut ini:

-----

!quote -> generate kutipan secara acak 
!news  -> generate berita terkini dari media
!follow (text) -> bot akan mengikuti teks yang kamu kirim
!help -> untuk memunculkan menu panduan penggunaan
!halo -> untuk menyapa bot

-----
`


const invalidCommand  = "Mohon maaf command tidak tersedia."

module.exports = { helpText, invalidCommand }