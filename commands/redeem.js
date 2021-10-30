// message.channel.type === 'dm'

const fs = require('fs');
const Discord = require('discord.js');

/**
 * @param {Discord.Client} client
 * @param {Discord.Message} message
 * @param {String[]} args
 */

module.exports.run = async (client, message, args) => {


// get the guild
const guild = client.guilds.cache.get('897275855431151657');
if (! guild) return console.error("404: guild with ID", guildID, "not found");

// get the member
const member = guild.members.cache.get(message.author.id);
if (! member) return console.error("404: user with ID", message.author.id, "not found in guild", guild.name);

// checking if bot has role management permission
if (! guild.me.hasPermission('MANAGE_ROLES'))
	return console.error("I don't have the right to manage roles !!!  :-( ");

// get the role
const role = guild.roles.cache.get('897451284859338752'); // Auctioneer Role
if (! role) return console.error("404: role with ID", roleID, "not found in guild", guild.name);



if (message.channel.type === 'dm') {
	let code = args[0];

	try {
		if (fs.existsSync(`./auctioneers/keys/${code}.json`)) {

			let rawdata = fs.readFileSync(`./auctioneers/keys/${code}.json`);
			let licenseinfo = JSON.parse(rawdata);
		  
			var licenseEmbed = new Discord.MessageEmbed()

			.setColor('5194ff')
			.setTitle('Buy more Auctions')
			.setURL('https://shoppy.gg/+DaddyAuctions')
			.setDescription('You now have access to all Auctioneer features')
			.addFields(
				{
					"name": "> Auctions Available",
					"value": `> \`${licenseinfo.auctions}\``,
					"inline": true
				  },
				  {
					"name": "> License Key",
					"value": `> \`${licenseinfo.key}\``,
					"inline": true
				  },
			)
			.setAuthor('License key successfully redeemed by ' + member.displayName, message.author.displayAvatarURL())
			.setTimestamp()
			.setFooter(`Daddy's Auction House`, 'https://i.imgur.com/TLzNDbg.png')
		
			message.channel.send(licenseEmbed);

			member.roles.add(role).then(function() {
				
				console.log("role", role.name, "added to", member.displayName, "on server", guild.name);

				let auctioneerinfo = {
					userid: member.id,
					username: member.displayName,
					auctions: licenseinfo.auctions,
				}
				let jsonString = JSON.stringify(auctioneerinfo, null, 2);
				fs.writeFile(`./auctioneers/users/${member.id}.json` , jsonString, err => {
					if (err) {
						console.log(`Error writing user file for ${member.displayName} | ${member.id}`, err)
					} else {
						console.log(`Created user file for ${member.displayName} | ${member.id}`)
					}
				})

			}).catch(function(err) {
				console.error("could not assign role", role.name,
			"to", member.user.name,
			"on server", guild.name,
			"because", error.message);
});

			fs.unlink(`./auctioneers/keys/${code}.json`, (err => {
				if (err) console.log(err);
			}))
			
		} else {
			
			message.author.send('no.. noo... nooo....', {
				files: ['https://tenor.com/view/no-bugs-bunny-nope-gif-14359850.gif']
			  });

		}
	  } catch(err) {
		console.error(err)
	  }

	/* if (!fs.readFileSync(`./auctioneers/keys/${code}.json`)) {

		message.reply('invalid')

	} else {

		let rawdata = fs.readFileSync(`./auctioneers/keys/${code}.json`);
		let licenseinfo = JSON.parse(rawdata);


	} */

	

	// Opdater state på keyen



	  //

	message.reply(`code: \`${code}\``)
}

}




module.exports.config = {
	name: "redeem",
	description: 'Creates button role!',
	usage: '?redeem',
	botPerms: [],
	userPerms: [],
	aliases: [],
};