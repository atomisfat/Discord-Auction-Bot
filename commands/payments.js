const Discord = require('discord.js');
var request = require("request")

/*

THIS IS NOT HARD-CODED

TODO:
Payment tracker
better method for handling payments idk

*/


/**
 * @param {Discord.Client} client
 * @param {Discord.Message} message
 */

 function isNumeric(num){
    return !isNaN(num)
  }

  const btcaddress = `bc1qt065y9rwkhl0gcq46qyhj4m9v6ewpdewzvd5e2xx4v55l7853svs4mtw53`;

  const ltcaddress = `ltc1q3sy60qy7rxvghryvrn99gytaxp5anmxe87w0wt7r6nsft5p8fxjs6f9t5r`;

  
module.exports.run = async (client, message, args) => {

  console.log(args[1])
    //More readable syntax

  const per = "896546427617026080" // Administrators role
  if(message.member.roles.cache.some(h=>per.includes(h.id))){


    message.delete();

      if (args[0] == 'btc') {

        var url = `https://api.coinconvert.net/convert/usd/btc?amount=${args[1]}`
    
        request({
            url: url,
            json: true
        }, function (error, response, body) {
        
            if (!error && response.statusCode === 200) {
                console.log(body.BTC) // Print the json response
    
                let btcembed = new Discord.MessageEmbed()
                .setColor("#4e5d94")
                .setTitle("Payment | Bitcoin | ADIOS")
                .setDescription(`Thank you for using us as your refunders, on behalf of the whole team - i hope you had a good time.`)
                .addFields(
                    { name: 'Address', value: `\`${btcaddress}\`` },
            
                    { name: 'Amount', value: `\`${body.BTC}\` | ${args[1]}.00 USD` },
                )
                .setImage("https://i.imgur.com/KfTlRBT.gif")
                .setThumbnail('https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/BTC_Logo.svg/2000px-BTC_Logo.svg.png')
                .setTimestamp()
                .setFooter('Please send transaction link when you have paid', 'https://i.imgur.com/N8QkvfV.png');
            
                message.channel.send(btcembed);

            }
        })

      } else if (args[0] == 'ltc') {

        var url = `https://api.coinconvert.net/convert/usd/ltc?amount=${args[1]}`
    
        request({
            url: url,
            json: true
        }, function (error, response, body) {
        
            if (!error && response.statusCode === 200) {
                console.log(body.LTC) // Print the json response
    
                let btcembed = new Discord.MessageEmbed()
                .setColor("#4e5d94")
                .setTitle("Payment | Litecoin | ADIOS")
                .setDescription(`Thank you for using us as your refunders, on behalf of the whole team - i hope you had a good time.`)
                .addFields(
                    { name: 'Address', value: `\`${ltcaddress}\`` },
            
                    { name: 'Amount', value: `\`${body.LTC}\` | ${args[1]}.00 USD` },
                )
                .setImage("https://i.imgur.com/KfTlRBT.gif")
                .setThumbnail('https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/LTC-400.png/600px-LTC-400.png')
                .setTimestamp()
                .setFooter('Please send transaction link when you have paid', 'https://i.imgur.com/N8QkvfV.png');
            
                message.channel.send(btcembed);

            }
        })

      }
    

    } else {
      return message.reply('adios')
    }

};

module.exports.config = {
	name: 'payment',
	description: 'Creates button role!',
	usage: '?payment',
	botPerms: [],
	userPerms: [],
	aliases: [],
};