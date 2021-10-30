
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

      /*let auctioneerinfo = fs.readFileSync(`./auctioneers/users/${message.author.id}.json`);
			let auctioneerinfojson = JSON.parse(auctioneerinfo);

      let auctionsleft = auctioneerinfojson.auctions;

      console.log(auctionsleft);*/

if(message.channel.id !== '897462926661804042') return message.reply('this command can only be executed in <#897462926661804042>.'); 

function EachEmbed (contentIndex) {
  const dmEmb = new Discord.MessageEmbed()
                  .setTitle(contentIndex)
                  .setColor('#4e5d94')
                  .setFooter('Not replying will cancel the auction listing')
                  
                  
  return dmEmb;
}

const answers = [];
const question = Object.values(q)

  const startedApp = new Discord.MessageEmbed()
   .setTitle("Auction Listing Started")
   .setDescription('Check your DMs')
   .setAuthor('Daddy\'s Auction House', 'https://i.imgur.com/TLzNDbg.png')
   .setColor('#4e5d94')
   .setTimestamp()
   .setFooter(`Listing started by ${message.author.displayName}`, 'https://i.imgur.com/TLzNDbg.png')
message.channel.send(startedApp)
 
 const dmStartApp = new Discord.MessageEmbed()
   .setThumbnail('https://i.imgur.com/TLzNDbg.png')
  .setTitle(":money_with_wings: Let's make some money!")
  .setDescription('Answer question below as they are sent.')
  .setColor('#4e5d94')
let appChannel = await message.author.send(dmStartApp);


for(let index = 0; index < question.length; index++) {

await message.author.send(EachEmbed(question[index]));
  let answer = await appChannel.channel.awaitMessages(answer => answer.author.id != client.user.id,  {max: 1});
  console.log(answer);
  answers[index] = (answer.map(answers => answers.content).join());
}

message.author.send('Auction has been listed.', {
  files: ['https://c.tenor.com/q40t49UNexEAAAAC/kachow-cars.gif']
});

  

  const Embed = new Discord.MessageEmbed()
  .setAuthor(message.member.displayName + " added Auction Listing", message.author.displayAvatarURL())
  .setFooter(`Tag: ${message.member.displayName} | ID: ${message.author.id}`)
  .setThumbnail('https://i.imgur.com/TLzNDbg.png')
  .setColor('#4e5d94')
  
  /* ATTACH TO EMBED */
  question.forEach((q,i)=>{
      Embed.addField(q,"\`" + answers[i] + "\`")
  
  })
  
  const appLogs = client.channels.cache.get('897461582118940723');
   if (!appLogs) return console.error("[WARNING]: Log channel not set or invalid.");
  await appLogs.send(Embed)
  const exampleEmbed = new Discord.MessageEmbed()

    .setColor('#4e5d94')
    .setTitle(`${answers[0]}`)
    .setURL(`${answers[2]}`)
    .setAuthor('Auction hosted by ' + message.member.displayName, message.author.displayAvatarURL())
    .setThumbnail('https://i.imgur.com/TLzNDbg.png')
    .addFields(
      {
        "name": "Start Bid",
        "value": `${answers[3]}`,
        "inline": true
      },
        {
            "name": "Buy Now",
            "value": `${answers[4]}`,
            "inline": true
          },
          {
            "name": "New Price",
            "value": `${answers[5]}`,
             "inline": true
          },       
          {
            "name": "Status",
            "value": `${answers[6]}`,
            "inline": true
          },
          {
            "name": "Shipping from",
            "value": `${answers[7]}`,
            "inline": true
          },
          {
            name: '\u200B',
            value: '\u200B',
            inline: true
        },
    )
    .setImage(`${answers[8]}`)
    .setTimestamp()
    .setFooter(`Daddy's Auction House`, 'https://i.imgur.com/TLzNDbg.png')
		
		message.guild.channels.create(`『💻』${answers[1]}`, { parent: '897289439460597841' })
		.then(result => {
			client.channels.cache.get(result.id).send(`<@&897451086439399474>`);
			client.channels.cache.get(result.id).send(exampleEmbed);

			let auctioninfojson = {
				"channelid": result.id,
				"owner": message.author.id
			};
	
			// convert JSON object to string
			const data = JSON.stringify(auctioninfojson, null, 4);
	
			fs.writeFile(`./commands/auctions/${result.id}.json`, data, (err) => {
				if (err) {
					throw err;
				}
			});

      let auctioneerinfo = fs.readFileSync(`./auctioneers/users/${message.author.id}.json`);
			let auctioneerinfojson = JSON.parse(auctioneerinfo);

      let auctionsleft = auctioneerinfojson.auctions - 1;

      let auctioneerinfonew = {
        userid: message.author.id,
        username: message.member.displayName,
        auctions: auctionsleft,
      }
      let jsonString = JSON.stringify(auctioneerinfonew, null, 2);
      fs.writeFile(`./auctioneers/users/${message.author.id}.json` , jsonString, err => {
        if (err) {
          console.log(`Error writing user file for ${message.member.displayName} | ${message.member.id}`, err)
        } else {
          console.log(`Updated user file for ${message.member.displayName} | ${message.member.id}`)
        }
      })

		})
      
	} else message.channel.send(`You don't have permission to use this command.`).then(msg => msg.delete({ timeout: 10000 }));


}




module.exports.config = {
	name: 'auc',
	description: 'Creates button role!',
	usage: '?auc',
	botPerms: [],
	userPerms: [],
	aliases: [],
};