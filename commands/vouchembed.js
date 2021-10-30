const Discord = require('discord.js');
/**
 * @param {Discord.Client} client
 * @param {Discord.Message} message
 * @param {String[]} args
 */

 function isNumeric(num){
    return !isNaN(num)
  }

module.exports.run = async (client, message, args) => {

    
    let ballembed = new Discord.MessageEmbed()
    .setColor("#4e5d94")
    .setTitle("Vouches | ADIOS")
    .setDescription(`All are vouches added by our clients.`)
    .addFields(
        { name: 'View all vouches', value: `Run \`!vouches\` in my DMs` },

        { name: 'Add a vouch', value: `Run \`!addvouch LINK\` in my DMs - link must end with a picture exstension (.jpg or .png)` },

    )
    .setThumbnail("https://i.imgur.com/ck98CyJ.png")

    message.channel.send(ballembed);

};

module.exports.config = {
	name: 'vouchembed',
	description: 'Creates button role!',
	usage: '?vouchembed',
	botPerms: [],
	userPerms: [],
	aliases: [],
};