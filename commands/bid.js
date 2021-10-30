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

    if(message.channel.parentID != '897289439460597841') {
        message.reply('This command can only be ran inside auctions.')
    } else {

    

    if(isNumeric(args[0]) && args[0] >= 0){

    message.delete({ timeout: 250 })

    var exampleEmbed = new Discord.MessageEmbed()

    .setColor('#4e5d94')
    .addFields(
        {
            "name": "Amount",
            "value": args[0],
            "inline": true
          },
    )
    .setAuthor('New bid from ' + message.member.displayName, message.author.displayAvatarURL())
    .setTimestamp()
    .setFooter(`Bid placed at `)

    message.channel.send(exampleEmbed);
    
} else {
    message.delete({ timeout: 250 })
    message.reply('That is not a number.').then((message) => {
        message.delete({ timeout: 2250 })
        // expected output: "Success!"
      });
}
    }

};

module.exports.config = {
	name: 'bid',
	description: 'Creates button role!',
	usage: '?bid',
	botPerms: [],
	userPerms: [],
	aliases: [],
};