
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

            const data = fs.readFileSync(`./auctioneers/users/${message.author.id}.json`, 'utf8');
        
            // parse JSON string to JSON object
            console.log(message.author.id);
            let auctioninfo = JSON.parse(data);

            var infoEmbed = new Discord.MessageEmbed()

			.setColor('5194ff')
			.setTitle('Add more Auctions')
			.setURL('https://shoppy.gg/+DaddyAuctions')
			.setDescription('Status lookup for ' + message.author.username)
			.addFields(
				{
					"name": "> Auctions Available",
					"value": `> \`${auctioninfo.auctions}\``,
					"inline": true
				  }
			)
			.setAuthor('Auctioneer Pass | ' + message.author.username, message.author.displayAvatarURL())
			.setTimestamp()
			.setFooter(`Daddy's Auction House`, 'https://i.imgur.com/TLzNDbg.png')

            message.channel.send(infoEmbed);

        } catch (err) {
            message.reply(`Unknown error occured. Please contact Daddy or Agile.`);
        }
      
	} else message.channel.send(`You don't have permission to use this command.`).then(msg => msg.delete({ timeout: 10000 }));


}




module.exports.config = {
	name: 'status',
	description: 'Creates button role!',
	usage: '?end',
	botPerms: [],
	userPerms: [],
	aliases: [],
};