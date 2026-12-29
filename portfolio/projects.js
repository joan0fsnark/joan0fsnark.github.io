const repo = "https://github.com/joan0fsnark/";
const projects = [
{
 id:"scoot", title:"ScootRoute", group:["Apps"],
 summary:"A route planner for scooter riders, with a working demo for Mumbai.",
 tags:["Expo","Express","Valhalla"],
 paragraphs:["I wanted a map that took my scooter’s speed and the hills along the way seriously. I built a planner that connects an Expo interface to a routing service and turns the results into a map, an elevation profile, and turn-by-turn directions.",
 "Try Gateway of India to CSMT. Search covers India, while routing covers the Mumbai metro area. The demo may take a minute to start. Some routes can still include highways, so check the roads before riding."],
 links:[["Try the Mumbai Demo","https://scootroute-mumbai.onrender.com/"],["View Code",repo+"ScootRoute-Mumbai"]]
},
{
 id:"redact", title:"RedactRemover", group:["Bots","Tools"],
 summary:"A Reddit moderation bot that spots replacement text left behind by Redact.",
 tags:["Devvit","TypeScript","React"],
 paragraphs:["Redact changes the wording it uses to overwrite posts and comments. That makes a single keyword filter easy to outgrow. I built a Reddit app that checks edits for familiar notices and flags less certain matches for a moderator to review.",
 "Moderators can preview new rules and reverse a removal from the archive. Restoring an item makes the edited version visible again. The author’s original words stay private."],
 links:[["Open Reddit Listing","https://developers.reddit.com/apps/redactremoverbot"]]
},
{
 id:"chile", title:"Chile Index Explorer", group:["Apps","Education"],
 summary:"A searchable guide to chile varieties, botanical names, and Scoville heat levels.",
 tags:["Python","Streamlit","Data visualization"],
 paragraphs:["A spreadsheet decided that a pepper with a heat rating of 2/10 was a date. That was one of the stranger problems I had to fix before anyone could reliably sort the chiles by heat.",
 "I wrote a Python pipeline to clean mixed ratings and standardize botanical names, then built an interactive dashboard for exploring the results. The underlying collection was compiled by u/BennyTheAstronaut."],
 links:[["Explore Chiles","https://chileheads.streamlit.app/"],["View Code",repo+"chile-index"]]
},
{
 id:"whisk", title:"Pixel & Whisk", group:["Education","Apps"],
 summary:"My pixel-art home for tech help, cooking, and hands-on classes in San Francisco.",
 tags:["HTML","CSS","JavaScript"],
 paragraphs:["I founded Pixel & Whisk so I could teach the way I like to learn, by making something. A student might build their first game in Scratch or figure out what happens when they change one ingredient in a recipe.",
 "I designed the curriculum and built a class calculator that lets families choose a topic, set a session length, and see what each student pays as friends join the group."],
 links:[["Visit Pixel & Whisk","https://pixelandwhisk.com/"],["View Code",repo+"joan0fsnark.github.io"]]
},
{
 id:"taylor", title:"Taylor or Trump?", group:["Games"],
 summary:"A quote guessing game with an unexpectedly tricky pair of speakers.",
 tags:["Web game","Netlify"],
 paragraphs:["Who said it, Taylor Swift or Donald Trump? Make your pick, then read the full quote before you move on to the next round.",
 "I balanced the question bank with 28 quotes from each speaker. The full reveal is my favorite part. A few more words can completely change how you hear a line."],
 links:[["Play the Game","https://taylorortrump.netlify.app/"]]
},
{
 id:"quiz", title:"STEAM Quiz Show", group:["Games","Education","Tools"],
 summary:"A classroom game show with team colors, question packs, and live scoring.",
 tags:["Python","Tkinter","JSON"],
 paragraphs:["When I’m hosting a quiz, I want to spend my time listening to the kids. I built a desktop dashboard to handle whose turn it is, keep score, and reveal the answer when everyone is ready.",
 "Teachers can load a question set, choose team colors, skip questions, and undo a scoring mistake. The included packs cover animals, climate, general knowledge, and wildlife facts."],
 links:[["View Code",repo+"QuizShow"]]
},
{
 id:"export", title:"Exportify", group:["Tools","Apps"],
 summary:"A way to turn Spotify playlists into files you can open in a spreadsheet.",
 tags:["Python","Flask","Spotipy"],
 paragraphs:["I worked with a collaborator on a playlist exporter that uses Spotify’s API. The Flask interface accepts a playlist URL and exports the track data in a tab-separated file.",
 "There’s also a command-line version that accepts a playlist URI. The repository includes the setup steps for running it locally with Spotify developer credentials."],
 links:[["View Code",repo+"exportify"]]
},
{
 id:"snape", title:"Snape Bot", group:["Bots"],
 summary:"A tiny Reddit bot with a very specific cue and a flair for the dramatic.",
 tags:["Python","Reddit"],
 paragraphs:["The cue is “always.” When the bot spots it in a comment, it picks a Snape quote at random and replies.",
 "I used this small project to put the whole loop together, from reading comments and detecting a trigger to choosing a reply. The source is available on GitHub."],
 links:[["View Code",repo+"snape-bot"]]
},
{
 id:"markov", title:"Markov Chains Bot", group:["Bots","Tools"],
 summary:"A Python text generator that mixes the rhythms of different writing samples.",
 tags:["Python","Markov chains"],
 paragraphs:["What happens if you put a presidential address and a children’s story into the same text generator? I wrote a script that uses patterns in the input to pick what comes next.",
 "You can feed it a single text or combine several and see where the voice changes. The repository includes two sample inputs to get started."],
 links:[["View Code",repo+"LAB-markov-chains"]]
},
{
 id:"dice", title:"Diceweaver", group:["Games","Apps"], extra:true,
 summary:"Full-stack development for a virtual tabletop game platform.",
 tags:["JavaScript","MySQL","Handlebars","Sass"],
 paragraphs:["As an apprentice software engineer on the Diceweaver team, I worked on the virtual tabletop and helped bring new game catalogs and digital materials into the platform.",
 "My work included tracking down bugs, reviewing code with teammates, and documenting changes so other developers could pick them up."]
},
{
 id:"shop", title:"ShopLedger", group:["Tools"], extra:true,
 summary:"Bug fixes and regression tests for invoicing, stock counts, and cancellations.",
 tags:["JavaScript","Regression testing"],
 paragraphs:["I worked on a legacy shop management app where a single order could affect the invoice, the tax breakdown, and the stock count. I traced what happened at checkout and again when an order was canceled.",
 "I fixed invoice calculations, stock updates, and how the interface reported reconciliation status. I added regression tests for each of those paths."],
 links:[["View Merged Fixes",repo+"shopledger-legacy-workshop/pull/1"]]
},
{
 id:"lab", title:"iSTEAM Color Lab", group:["Education"], extra:true,
 summary:"Hands-on curriculum testing for five classroom science experiments.",
 tags:["Curriculum testing","Science education"],
 paragraphs:["I tested five activities for iSTEAM’s Color Lab, from colorful pinwheels and color spinners to lava lamps, elephant toothpaste, and oobleck.",
 "I ran the experiments and sent the curriculum team notes on what happened and where the instructions could be clearer for instructors."]
},
{
 id:"medico", title:"HMS Medico", group:["Apps","Tools"], extra:true,
 summary:"A usability and accessibility review of a healthcare management demo.",
 tags:["QA","Keyboard accessibility"],
 paragraphs:["I tested scheduling, billing, and care team workflows. In three different dialogs, pressing Tab past the last control moved focus out of the dialog. I reproduced the issue in reverse with Shift+Tab, too.",
 "I also found an enabled Remove item button that silently failed on the last invoice line. I documented the steps, expected behavior, and actual result so a developer could reproduce each issue."]
}
];
