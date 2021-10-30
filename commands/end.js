
const fs = require('fs');
const q = require("../questions.json");
// require Nuggies

const Nuggies = require('nuggies');
const Discord = require('discord.js');
/**
 * @param {Discord.Client} client
 * @param {Discord.Message} message
 * @param {String[]} args
 */

module.exports.run = async (client, message, args) => {


    const per = "897451284859338752"
    if(message.member.roles.cache.some(h=>per.includes(h.id))){

        try {

            const data = fs.readFileSync(`./commands/auctions/${message.channel.id}.json`, 'utf8');
        
            // parse JSON string to JSON object
            let auctioninfo = JSON.parse(data);
        
            console.log(`channelid: ${auctioninfo.channelid} \nowner: ${auctioninfo.owner}`);
        
            if (auctioninfo.owner == message.author.id) {
                message.reply('Auction will be deleted in 5 seconds.')
                const fetchedChannel = message.guild.channels.cache.get(auctioninfo.channelid);

                setTimeout(function(){
                    fetchedChannel.delete()
                }, 5000);

                fs.unlinkSync(`./commands/auctions/${message.channel.id}.json`)
   
            } else {
                message.delete(1000);
                message.reply('not gonna happen, sorry.', {
                    files: ['https://c.tenor.com/jNpoXPX1RGUAAAAC/no-cat.gif']
                  });
            }

        } catch (err) {
            message.reply(`Unknown error occured. Please contact Daddy or Agile.`);
        }
      
	} else message.channel.send(`You don't have permission to use this command.`).then(msg => msg.delete({ timeout: 10000 }));


}




module.exports.config = {
	name: 'end',
	description: 'Creates button role!',
	usage: '?end',
	botPerms: [],
	userPerms: [],
	aliases: [],
};