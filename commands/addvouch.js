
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

	

    const per = "902997307769888859" // Customer role
    if(message.member.roles.cache.some(h=>per.includes(h.id))){

        try {

			if (message.content.includes(".png" || ".jpg")) {

				// add pic to folder & upload to vouches channnel

			} else {

				// reply with fancy fuck-you message

			}

        } catch (err) {
            message.reply(`idk error.`);
        }
      
	} else message.channel.send(`You don't have permission to use this command.`).then(msg => msg.delete({ timeout: 10000 }));


}




module.exports.config = {
	name: 'addvouch',
	description: 'Creates button role!',
	usage: '?addvouch',
	botPerms: [],
	userPerms: [],
	aliases: [],
};