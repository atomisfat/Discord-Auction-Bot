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
    .setTitle("Rules | ADIOS")
    .setDescription(`Please follow our rules for everyone's safety! \nFollow the Discord TOS: https://discordapp.com/terms
    Follow the Discord Guidelines: https://discordapp.com/guidelines
    `)
    .addFields(
        { name: 'Be Respectful', value: `1: You must respect everyone inside this discord.
        \n2: Treat everyone how you would like to be treated.
        \n3: Leave your drama at the door don't bring it inside of this discord.
        \n4: No constant cursing keep it to a minimum.` },

        { name: 'No Advertisement', value: `1: Any sort of advertisement is prohibited inside of this discord .
        \n2: Links must be appropriate/relevance to this server content (If Approved by Administrators).
        \n3: DM advertising is highly prohibited from this server and if found guilty it will be a (INSTANT BAN).` },

        { name: 'No Illegal Content', value: `1: No threating to cause harm to a member .
        \n2: D.D.O.S is highly prohibited from this server and if found guilty it will be a (INSTANT BAN).
        \n3: Server Raiding is highly prohibited from this server and if found guilty it will be a (INSTANT BAN).` },

        { name: 'Offensive Content', value: `1: ALL NSFW is prohibited from this server .
        \n2: No Offensive Names or Profile Pictures.` },

        { name: 'Common Sense', value: `1: Any sort of spamming is prohibited.
        \n2: Political, Racial, and Religious discussions must be taken to dm's.
        \n3: Alternate accounts are prohibited.` }

    )
    .setImage("https://i.imgur.com/KfTlRBT.gif")

message.channel.send(ballembed);

};

module.exports.config = {
	name: 'rules',
	description: 'Creates button role!',
	usage: '?rules',
	botPerms: [],
	userPerms: [],
	aliases: [],
};