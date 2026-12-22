const shows = [
{s:'Netflix',batch:1,t:'Ripley',year:'2024',g:'Psychological crime thriller',a:'Andrew Scott, Dakota Fanning, Johnny Flynn',d:'A New York grifter takes a job retrieving a wealthy man’s son from Italy and sees an opening to remake his own life.',id:'tt11016042',r:'8.1'},
{s:'Netflix',batch:1,t:'The Beast in Me',year:'2025',g:'Psychological thriller',a:'Claire Danes, Matthew Rhys, Brittany Snow',d:'A grieving writer grows fascinated by her new neighbor, a real estate mogul once suspected in his wife’s disappearance.',id:'tt31974367',r:'7.4'},
{s:'Netflix',batch:1,t:'Black Rabbit',year:'2025',g:'Crime drama',a:'Jude Law, Jason Bateman, Cleopatra Coleman',d:'A New York restaurateur lets his brother back into his life, and old debts threaten the business and everything he’s built.',id:'tt23055142',r:'7.3'},
{s:'Netflix',batch:1,t:'3 Body Problem',year:'2024',g:'Science fiction mystery',a:'Jess Hong, Eiza González, Benedict Wong',d:'A group of scientists investigates events that seem to defy physics, following clues that stretch back decades to China.',id:'tt13016388',r:'7.5'},
{s:'Netflix',batch:1,t:'Zero Day',year:'2025',g:'Political thriller',a:'Robert De Niro, Jesse Plemons, Lizzy Caplan',d:'A former U.S. president leads an investigation into a devastating cyberattack as competing agendas and misinformation cloud the search.',id:'tt23872886',r:'7.0'},
{s:'Netflix',batch:2,t:'The Altruists',year:'2026',g:'Crime / financial drama',a:'Julia Garner, Anthony Boyle, Karan Soni',d:'The turbulent romance and business partnership between FTX founder Sam Bankman-Fried and Caroline Ellison unravel as their cryptocurrency empire collapses into a major fraud scandal.',id:'tt36786185',r:'6.4'},
{s:'Netflix',batch:2,t:'His & Hers',year:'2026',g:'Psychological mystery / thriller',a:'Tessa Thompson, Jon Bernthal',d:'A journalist returns to her hometown to investigate a killing, while a detective working the same case has his own reasons for distrusting her.',id:'tt33035373',r:'7.1'},
{s:'Netflix',batch:2,t:'The Diplomat',year:'2023 debut · 2025 season 3',g:'Political thriller',a:'Keri Russell, Rufus Sewell, Ali Ahn',d:'A U.S. diplomat lands a high-stakes ambassadorial assignment in London where international crises and backroom politics test her judgment. American production, despite its London setting.',id:'tt17491088',r:'8.1'},
{s:'Netflix',batch:2,t:'The Lincoln Lawyer',year:'2022 debut · 2026 season 4',g:'Legal drama / mystery',a:'Manuel Garcia-Rulfo, Becki Newton, Neve Campbell',d:'A Los Angeles defense attorney navigates increasingly complicated criminal cases while trying to understand what his clients are hiding.',id:'tt13833978',r:'7.8'},
{s:'Netflix',batch:2,t:'Griselda',year:'2024',g:'Crime drama / biographical thriller',a:'Sofía Vergara, Alberto Guerra, Christian Tappan',d:'A Colombian woman builds a powerful drug empire in Miami, confronting rivalries and the consequences of her ambition.',id:'tt15837600',r:'7.2'},
{s:'Netflix',batch:2,t:'The Hunting Wives',year:'2025',g:'Mystery thriller',a:'Brittany Snow, Malin Akerman, Dermot Mulroney',d:'A newcomer to an affluent Texas community gets drawn into a seductive social circle where secrets and a murder investigation threaten everyone.',id:'tt31038430',r:'6.8'},
{s:'Apple TV+',batch:1,t:'Franklin',year:'2024',g:'Historical drama',a:'Michael Douglas, Noah Jupe, Ludivine Sagnier',d:'Benjamin Franklin travels to France in 1776 to secure an alliance that could keep the American Revolution alive.',id:'tt18351584',r:'6.9'},
{s:'Apple TV+',batch:1,t:'Presumed Innocent',year:'2024',g:'Legal thriller',a:'Jake Gyllenhaal, Ruth Negga, Peter Sarsgaard',d:'A Chicago prosecutor becomes the main suspect in a colleague’s murder and struggles to hold his family together.',id:'tt17677860',r:'7.7'},
{s:'Apple TV+',batch:1,t:'Dope Thief',year:'2025',g:'Crime drama',a:'Brian Tyree Henry, Wagner Moura, Marin Ireland',d:'Two Philadelphia friends pose as federal agents to rob a dealer, only to discover they’ve crossed a much bigger operation.',id:'tt21638826',r:'7.0'},
{s:'Apple TV+',batch:1,t:'Manhunt',year:'2024',g:'Historical thriller',a:'Tobias Menzies, Anthony Boyle, Lovie Simone',d:'After Abraham Lincoln is assassinated, Secretary of War Edwin Stanton leads the search for John Wilkes Booth while Washington faces a political crisis.',id:'tt16912512',r:'7.2'},
{s:'Apple TV+',batch:1,t:'Smoke',year:'2025',g:'Crime thriller',a:'Taron Egerton, Jurnee Smollett, John Leguizamo',d:'An arson investigator and a detective pursue two serial fire setters while growing increasingly suspicious of each other.',id:'tt24163532',r:'6.6'},
{s:'Apple TV+',batch:2,t:'Severance',year:'2022 debut · 2025 season 2',g:'Psychological sci-fi thriller',a:'Adam Scott, Britt Lower, Patricia Arquette, John Turturro',d:'Employees undergo a procedure that separates their office memories from their personal lives, until strange discoveries make them question what the company is doing.',id:'tt11280740',r:'8.6'},
{s:'Apple TV+',batch:2,t:'Nocturne',year:'2026',g:'Crime thriller',a:'Liev Schreiber, Stephen Graham, Zazie Beetz',d:'A former Philadelphia homicide detective seeks a quieter existence in Pennsylvania, but a disturbing case draws him back into the orbit of a calculating criminal.',id:'tt26598805',r:'7.4'},
{s:'Apple TV+',batch:2,t:'Imperfect Women',year:'2026',g:'Psychological mystery / thriller',a:'Elisabeth Moss, Kerry Washington, Kate Mara',d:'A wealthy woman’s death exposes hidden fractures in a long friendship and forces those closest to her to revisit their past.',id:'tt31937954',r:'6.5'},
{s:'Apple TV+',batch:2,t:'For All Mankind',year:'2019 debut · 2026 season 5',g:'Alternate-history science fiction drama',a:'Joel Kinnaman, Wrenn Schmidt, Krys Marshall',d:'An alternate space race continues after the Soviet Union reaches the Moon first, changing the course of science, politics and human exploration.',id:'tt7772588',r:'8.1'},
{s:'Apple TV+',batch:2,t:'Lady in the Lake',year:'2024',g:'Crime mystery / period drama',a:'Natalie Portman, Moses Ingram',d:'An aspiring journalist in 1960s Baltimore investigates an overlooked murder, uncovering connections between two very different worlds.',id:'tt14022668',r:'6.0'},
{s:'Hulu',batch:1,t:'Paradise',year:'2025',g:'Political mystery thriller',a:'Sterling K. Brown, James Marsden, Julianne Nicholson',d:'A Secret Service agent investigates the president’s death in an exclusive community where almost everyone has something to hide.',id:'tt27444205',r:'7.9'},
{s:'Hulu',batch:1,t:'Death and Other Details',year:'2024',g:'Murder mystery',a:'Violett Beane, Mandy Patinkin, Lauren Patten',d:'A guest aboard a luxury ship becomes the prime suspect in a locked-room murder and teams up with a detective to clear her name.',id:'tt15439048',r:'6.7'},
{s:'Hulu',batch:1,t:'Under the Bridge',year:'2024',g:'Crime drama',a:'Riley Keough, Lily Gladstone, Vritika Gupta',d:'A writer and a police officer try to understand what happened to a missing teenager in British Columbia.',id:'tt1640719',r:'7.2'},
{s:'Hulu',batch:1,t:'Clipped',year:'2024',g:'Sports drama',a:'Laurence Fishburne, Ed O’Neill, Jacki Weaver, Cleopatra Coleman',d:'A recording sparks an NBA scandal, leaving Clippers coach Doc Rivers to lead the team through the fallout.',id:'tt19380952',r:'6.5'},
{s:'Hulu',batch:1,t:'The Testaments',year:'2026',g:'Dystopian drama',a:'Chase Infiniti, Lucy Halliday, Ann Dowd',d:'Two girls come of age under Gilead’s rules and begin to question the future the regime has planned for them.',id:'tt10970762',r:'8.2'},
{s:'Hulu',batch:2,t:'Furious',year:'2026',g:'Crime thriller',a:'Emmy Rossum, Lola Petticrew, Quincy Tyler Bernstine',d:'An FBI agent investigates a calculating female serial killer whose crimes point toward powerful men and an unsettling history.',id:'tt36303968',r:'7.8'},
{s:'Hulu',batch:2,t:'The Shards',year:'2026',g:'Crime mystery / psychological thriller',a:'Igby Rigney, Kaia Gerber, Homer Gere',d:'At an exclusive Los Angeles school in the early 1980s, a mysterious new student and unsettling events leave a teenager questioning the people around him.',id:'tt27543562',r:'6.0'},
{s:'Hulu',batch:2,t:'The Twisted Tale of Amanda Knox',year:'2025',g:'True-crime drama / legal thriller',a:'Grace Van Patten, Sharon Horgan, John Hoogenakker',d:'A dramatized account of the American student accused of murder in Italy and the lengthy legal battle that followed.',id:'tt31613279',r:'6.7'},
{s:'Hulu',batch:2,t:'The Handmaid’s Tale',year:'2017 debut · 2025 final season',g:'Dystopian science fiction drama',a:'Elisabeth Moss, Yvonne Strahovski, Ann Dowd',d:'A woman trapped in an authoritarian society that strips women of their rights tries to survive and resist the system controlling her.',id:'tt5834204',r:'8.3'},
{s:'Hulu',batch:2,t:'Tell Me Lies',year:'2022 debut · 2026 season 3',g:'Psychological relationship drama',a:'Grace Van Patten, Jackson White, Catherine Missal',d:'A volatile college romance develops into a years-long cycle of deception, manipulation and emotional fallout.',id:'tt13018148',r:'7.2'},
{s:'HBO Max',batch:1,t:'The Pitt',year:'2025',g:'Medical drama',a:'Noah Wyle, Tracy Ifeachor, Patrick Ball',d:'An hour at a time, the first season follows a single grueling shift in a Pittsburgh emergency department.',id:'tt31938062',r:'8.9'},
{s:'HBO Max',batch:1,t:'Task',year:'2025',g:'Crime thriller',a:'Mark Ruffalo, Tom Pelphrey, Emilia Jones',d:'An FBI agent in suburban Philadelphia leads a task force investigating a string of robberies targeting drug houses.',id:'tt28013708',r:'7.9'},
{s:'HBO Max',batch:1,t:'Tokyo Vice',year:'Season 2 · 2024 · debuted 2022',g:'Crime drama',a:'Ansel Elgort, Ken Watanabe, Rachel Keller',d:'An American reporter on the Tokyo police beat gets drawn into a world of organized crime and discovers how much a story can cost him.',id:'tt2887954',r:'8.1'},
{s:'HBO Max',batch:1,t:'The Girls on the Bus',year:'2024',g:'Political drama',a:'Melissa Benoist, Carla Gugino, Natasha Behnam, Christina Elmore',d:'Four journalists covering a presidential campaign navigate rivalries, friendships, and the pressure to break the next story.',id:'tt10970364',r:'6.7'},
{s:'HBO Max',batch:1,t:'Euphoria',year:'Season 3 · 2026 · debuted 2019',g:'Psychological drama',a:'Zendaya, Sydney Sweeney, Hunter Schafer',d:'A group of friends navigates addiction, identity, and intimacy as they try to find their footing as young adults.',id:'tt8772296',r:'8.1'},
{s:'HBO Max',batch:2,t:'High Value Target: The Hunt for Saddam',year:'2026',g:'Political thriller / historical drama',a:'Joel Kinnaman, Waleed Zuaiter',d:'A CIA analyst assigned to question Saddam Hussein begins to question the assumptions behind America’s invasion of Iraq.',id:'tt9142920',r:'6.3'},
{s:'HBO Max',batch:2,t:'True Detective',year:'2014 debut · 2024 season 4',g:'Crime mystery / detective drama',a:'Jodie Foster, Kali Reis (season 4)',d:'Two Alaska detectives investigate a disappearance at a remote research station. This season has an eerie, occasionally supernatural tone.',id:'tt2356777',r:'8.8'},
{s:'HBO Max',batch:2,t:'The Cleaning Lady',year:'2022 debut · 2025 season 4',g:'Crime thriller',a:'Élodie Yung, Martha Millan, Sean Lew',d:'A doctor forced into the Las Vegas criminal underworld becomes indispensable to dangerous people and struggles to escape their influence.',id:'tt11188624',r:'5.2'},
{s:'HBO Max',batch:2,t:'Mare of Easttown',year:'2021 · older alternative',g:'Crime mystery',a:'Kate Winslet, Julianne Nicholson, Jean Smart',d:'A Pennsylvania detective investigates a murder in a close-knit community, where personal histories complicate the search for the truth.',id:'tt10155688',r:'8.4'},
{s:'HBO Max',batch:2,t:'The Night Of',year:'2016 · older alternative',g:'Crime mystery / legal drama',a:'Riz Ahmed, John Turturro, Bill Camp',d:'A young man finds himself accused of murder after a night he can barely remember. His attorney tries to piece together a case under intense pressure.',id:'tt2401256',r:'8.4'},
{s:'Peacock',batch:1,t:'Long Bright River',year:'2025',g:'Crime mystery',a:'Amanda Seyfried, Nicholas Pinnock, Ashleigh Cummings',d:'A Philadelphia patrol officer investigating a series of deaths sees possible connections to her own family and her missing sister.',id:'tt8332798',r:'6.8'},
{s:'Peacock',batch:1,t:'M.I.A.',year:'2026',g:'Crime thriller',a:'Shannon Gisela, Cary Elwes, Danay Garcia',d:'A young woman from the Florida Keys enters Miami’s criminal underworld searching for answers about what happened to her relatives.',id:'tt33253070',r:'6.5'},
{s:'Peacock',batch:1,t:'Law & Order',year:'Season 26 · 2026 · debuted 1990',g:'Police and legal procedural',a:'Reid Scott, Maura Tierney, Tony Goldwyn',d:'New York detectives investigate crimes and prosecutors take the same cases to court, where the evidence faces a different test.',id:'tt0098844',r:'7.8'},
{s:'Peacock',batch:1,t:'Chicago Med',year:'Season 12 · 2026 · debuted 2015',g:'Medical drama',a:'S. Epatha Merkerson, Oliver Platt, Darren Barnet',d:'A Chicago hospital team faces difficult diagnoses and decisions in a busy emergency department.',id:'tt4655480',r:'7.6'},
{s:'Peacock',batch:1,t:'Brilliant Minds',year:'2024',g:'Medical drama',a:'Zachary Quinto, Tamberla Perry, Ashleigh LaThrop',d:'A Bronx neurologist and his team work through unusual medical cases, looking beyond symptoms to understand their patients.',id:'tt26448526',r:'7.2'},
{s:'Peacock',batch:2,t:'All Her Fault',year:'2025',g:'Psychological mystery / thriller',a:'Sarah Snook, Dakota Fanning, Michael Peña, Jake Lacy',d:'A mother arrives to collect her son from a playdate and finds that he is missing, prompting a search that uncovers secrets among those closest to the case.',id:'tt31314751',r:'7.5'},
{s:'Peacock',batch:2,t:'Dr. Death',year:'2021 debut · season 2 (2023)',g:'True-crime medical thriller (scripted)',a:'Édgar Ramírez, Mandy Moore (season 2)',d:'A celebrated surgeon attracts international acclaim while a journalist and medical colleagues become increasingly suspicious of his claims.',id:'tt9174558',r:'8.6'},
{s:'Peacock',batch:2,t:'Law & Order: Special Victims Unit',year:'1999 debut · 2026 season 28',g:'Crime procedural / legal drama',a:'Mariska Hargitay, Ice-T',d:'A New York police team investigates sensitive criminal cases, following the evidence from initial reports through the justice system.',id:'tt0203259',r:'8.1'},
{s:'Peacock',batch:2,t:'Gracepoint',year:'2014 · older alternative',g:'Crime mystery',a:'Anna Gunn, David Tennant, Michael Peña',d:'A small California coastal town is shaken by a child’s death, and two detectives discover that almost everyone has something to conceal. American adaptation of a British series.',id:'tt2402603',r:'6.1'},
{s:'Peacock',batch:2,t:'Homicide: Life on the Street',year:'1993–1999 · older alternative',g:'Crime procedural / drama',a:'Andre Braugher, Richard Belzer, Yaphet Kotto',d:'Baltimore detectives work difficult homicide cases in an unusually realistic portrait of police work, interrogation and moral uncertainty.',id:'tt0106028',r:'8.7'}
];
const movies = [
  {
    "s": "Netflix",
    "t": "Train Dreams",
    "year": "2025",
    "g": "Period drama",
    "a": "Joel Edgerton, Felicity Jones, Clifton Collins Jr.",
    "d": "A logger and railroad worker builds a life in the American Northwest as rapid industrial change transforms the world around him.",
    "id": "tt29768334",
    "r": "7.5",
    "source": "https://www.netflix.com/us/browse/genre/81397794",
    "kind": "movie"
  },
  {
    "s": "Netflix",
    "t": "Nuremberg",
    "year": "2025",
    "g": "Historical legal drama",
    "a": "Rami Malek, Russell Crowe, Michael Shannon",
    "d": "An American psychiatrist examines Nazi leaders awaiting trial after World War II, trying to understand their personalities and the nature of their crimes.",
    "id": "tt29567915",
    "r": "7.3",
    "source": "https://www.justwatch.com/us/movie/nuremberg-0",
    "kind": "movie"
  },
  {
    "s": "Netflix",
    "t": "Song Sung Blue",
    "year": "2025",
    "g": "Biographical music drama",
    "a": "Hugh Jackman, Kate Hudson, Michael Imperioli",
    "d": "Two struggling Milwaukee musicians discover an unexpected opportunity when they form a Neil Diamond tribute band.",
    "id": "tt30343021",
    "r": "7.3",
    "source": "https://www.netflix.com/title/82699474",
    "kind": "movie"
  },
  {
    "s": "Netflix",
    "t": "Carolina Caroline",
    "year": "2025 · U.S. release 2026",
    "g": "Crime thriller",
    "a": "Samara Weaving, Kyle Gallner, Kyra Sedgwick",
    "d": "A restless young woman leaves rural Texas with a charismatic con man, setting off on a dangerous journey through the American South.",
    "id": "tt33365126",
    "r": "6.6",
    "source": "https://www.justwatch.com/us/movie/carolina-caroline",
    "kind": "movie"
  },
  {
    "s": "Netflix",
    "t": "A House of Dynamite",
    "year": "2025",
    "g": "Political thriller",
    "a": "Idris Elba, Rebecca Ferguson, Gabriel Basso",
    "d": "U.S. officials face agonizing choices when an unidentified missile threatens the country and time to respond rapidly runs out.",
    "id": "tt32376165",
    "r": "6.4",
    "source": "https://www.netflix.com/us/browse/genre/81397794",
    "kind": "movie"
  },
  {
    "s": "Apple TV+",
    "t": "Tenzing",
    "year": "2026",
    "g": "Biographical adventure drama",
    "a": "Genden Phuntsok, Tom Hiddleston, Willem Dafoe",
    "d": "The Himalayan climber Tenzing Norgay joins Edmund Hillary in an extraordinary expedition to Mount Everest. U.S./Australian production.",
    "id": "tt6262770",
    "r": "7.4",
    "source": "https://www.apple.com/tv-pr/originals/tenzing/",
    "kind": "movie"
  },
  {
    "s": "Apple TV+",
    "t": "Being Heumann",
    "year": "2026",
    "g": "Historical docudrama",
    "a": "Ruth Madeley, Mark Ruffalo, Dylan O’Brien",
    "d": "Disability-rights organizer Judy Heumann leads a 1977 protest at San Francisco’s federal building to press for accessibility protections.",
    "id": "tt15095848",
    "r": "6.9",
    "source": "https://www.apple.com/tv-pr/originals/being-heumann/",
    "kind": "movie"
  },
  {
    "s": "Apple TV+",
    "t": "The Lost Bus",
    "year": "2025",
    "g": "Disaster thriller / docudrama",
    "a": "Matthew McConaughey, America Ferrera, Yul Vazquez",
    "d": "During the devastating Camp Fire, a school bus driver and a teacher try to get their young passengers to safety.",
    "id": "tt21103218",
    "r": "6.8",
    "source": "https://www.apple.com/tv-pr/originals/the-lost-bus/",
    "kind": "movie"
  },
  {
    "s": "Apple TV+",
    "t": "Echo Valley",
    "year": "2025",
    "g": "Psychological thriller",
    "a": "Julianne Moore, Sydney Sweeney, Domhnall Gleeson",
    "d": "A horse trainer’s secluded Pennsylvania life is disrupted when her frightened adult daughter turns up covered in someone else's blood.",
    "id": "tt27052633",
    "r": "6.3",
    "source": "https://www.apple.com/tv-pr/originals/echo-valley/",
    "kind": "movie"
  },
  {
    "s": "Apple TV+",
    "t": "Highest 2 Lowest",
    "year": "2025",
    "g": "Crime thriller",
    "a": "Denzel Washington, Jeffrey Wright, Ilfenesh Hadera",
    "d": "A prominent New York music executive finds himself at the center of an intricate ransom scheme, forcing him to confront questions of loyalty and responsibility.",
    "id": "tt31194612",
    "r": "5.5",
    "source": "https://www.apple.com/tv-pr/originals/highest-2-lowest/",
    "kind": "movie"
  },
  {
    "s": "Hulu",
    "t": "A Complete Unknown",
    "year": "2024 · Dec 25 release",
    "g": "Biographical music drama",
    "a": "Timothée Chalamet, Edward Norton, Elle Fanning",
    "d": "A young Bob Dylan arrives in New York and begins reshaping the folk music scene as his fame and ambitions grow.",
    "id": "tt11563598",
    "r": "7.3",
    "source": "https://www.justwatch.com/us/movie/a-complete-unknown",
    "kind": "movie"
  },
  {
    "s": "Hulu",
    "t": "The Life of Chuck",
    "year": "2024 · U.S. release 2025",
    "g": "Speculative psychological drama",
    "a": "Tom Hiddleston, Jacob Tremblay, Benjamin Pajak",
    "d": "Three unusual chapters in an ordinary accountant’s life explore memory, mortality and the significance of everyday moments.",
    "id": "tt12908150",
    "r": "7.3",
    "source": "https://www.justwatch.com/us/movie/the-life-of-chuck",
    "kind": "movie"
  },
  {
    "s": "Hulu",
    "t": "Springsteen: Deliver Me from Nowhere",
    "year": "2025",
    "g": "Biographical music drama",
    "a": "Jeremy Allen White, Jeremy Strong, Odessa Young",
    "d": "Bruce Springsteen wrestles with personal struggles and artistic expectations as he begins recording the intimate album Nebraska.",
    "id": "tt31923069",
    "r": "6.6",
    "source": "https://www.hulu.com/movie/49e49225-e6d9-4cd2-880a-c8f89f9b611b",
    "kind": "movie"
  },
  {
    "s": "Hulu",
    "t": "Neighborhood Watch",
    "year": "2025",
    "g": "Crime mystery / thriller",
    "a": "Jack Quaid, Jeffrey Dean Morgan, Malin Akerman",
    "d": "A young man becomes convinced he witnessed an abduction, but when authorities dismiss his account, he turns to a skeptical former security guard.",
    "id": "tt1714918",
    "r": "6.2",
    "source": "https://www.justwatch.com/us/movie/neighborhood-watch",
    "kind": "movie"
  },
  {
    "s": "Hulu",
    "t": "In the Blink of an Eye",
    "year": "2026",
    "g": "Speculative science fiction drama",
    "a": "Kate McKinnon, Rashida Jones, Daveed Diggs",
    "d": "Three stories unfold in different eras, connecting the distant past, the present and humanity’s possible future.",
    "id": "tt6341826",
    "r": "6.1",
    "source": "https://www.justwatch.com/us/movie/in-the-blink-of-an-eye-2026",
    "kind": "movie"
  },
  {
    "s": "HBO Max",
    "t": "The Housemaid",
    "year": "2025",
    "g": "Psychological thriller",
    "a": "Sydney Sweeney, Amanda Seyfried, Brandon Sklenar",
    "d": "A woman takes a live-in housekeeping job with a wealthy couple and begins to suspect that their luxurious home conceals dangerous secrets.",
    "id": "tt27543632",
    "r": "6.7",
    "source": "https://www.justwatch.com/us/movie/the-housemaid-0",
    "kind": "movie"
  },
  {
    "s": "HBO Max",
    "t": "Lurker",
    "year": "2025",
    "g": "Psychological thriller",
    "a": "Théodore Pellerin, Archie Madekwe, Havana Rose Liu",
    "d": "A retail worker befriends a rising musician, becoming increasingly fixated on the status and access that come with their connection.",
    "id": "tt13651462",
    "r": "6.7",
    "source": "https://www.hbomax.com/movie/2fd95ccf-00f2-4540-b649-b05c9570b0c3",
    "kind": "movie"
  },
  {
    "s": "HBO Max",
    "t": "Christy",
    "year": "2025",
    "g": "Sports biographical drama",
    "a": "Sydney Sweeney, Ben Foster, Merritt Wever",
    "d": "Boxer Christy Martin battles for recognition in a male-dominated sport while navigating a perilous personal life.",
    "id": "tt32323252",
    "r": "6.6",
    "source": "https://www.justwatch.com/us/movie/christy-2025",
    "kind": "movie"
  },
  {
    "s": "HBO Max",
    "t": "The Smashing Machine",
    "year": "2025",
    "g": "Sports biographical drama",
    "a": "Dwayne Johnson, Emily Blunt, Ryan Bader",
    "d": "Mixed martial arts pioneer Mark Kerr grapples with the toll of competition, fame and addiction during his rise in the sport.",
    "id": "tt11214558",
    "r": "6.3",
    "source": "https://www.justwatch.com/us/movie/the-smashing-machine",
    "kind": "movie"
  },
  {
    "s": "HBO Max",
    "t": "The Alto Knights",
    "year": "2025",
    "g": "Historical crime drama",
    "a": "Robert De Niro, Debra Messing, Cosmo Jarvis",
    "d": "Two former friends, Frank Costello and Vito Genovese, become rival crime bosses competing for influence over New York’s underworld.",
    "id": "tt21815562",
    "r": "5.9",
    "source": "https://www.justwatch.com/us/movie/wise-guys-2024",
    "kind": "movie"
  },
  {
    "s": "Peacock",
    "t": "Disclosure Day",
    "year": "2026",
    "g": "Science fiction mystery / thriller",
    "a": "Emily Blunt, Josh O’Connor, Colin Firth",
    "d": "A meteorologist and a government whistleblower encounter evidence of a long-running conspiracy concerning extraterrestrial life.",
    "id": "tt15047880",
    "r": "6.3",
    "source": "https://www.peacocktv.com/stream-movies/disclosure-day",
    "kind": "movie"
  },
  {
    "s": "Peacock",
    "t": "Drop",
    "year": "2025",
    "g": "Suspense mystery / thriller",
    "a": "Meghann Fahy, Brandon Sklenar, Violett Beane",
    "d": "A first date at a Chicago restaurant takes a sinister turn when anonymous messages on a woman’s phone threaten someone she loves.",
    "id": "tt32149847",
    "r": "6.1",
    "source": "https://www.justwatch.com/us/movie/drop-2025",
    "kind": "movie"
  },
  {
    "s": "Peacock",
    "t": "The Sheriffs of Savage Wells",
    "year": "2026",
    "g": "Western romantic drama",
    "a": "Ryann Bailey, Jeff Dickamore, James Gaisford",
    "d": "Two unlikely rivals compete for a sheriff’s badge, then discover they must work together to protect the small frontier town.",
    "id": "tt38630826",
    "r": "5.6",
    "source": "https://www.peacocktv.com/watch-online/movies/the-sheriffs-of-savage-wells/5b0b1d5a-c3b3-3849-ad21-154e1243b0e8",
    "kind": "movie"
  },
  {
    "s": "Peacock",
    "t": "The Pool Boy",
    "year": "2026",
    "g": "Crime drama / thriller",
    "a": "Ciera Angelia, Landon Brittain, Antonio Jaramillo",
    "d": "A newcomer to Los Angeles gains entry to an exclusive social scene, but a high-profile murder puts his future in jeopardy.",
    "id": "tt37969351",
    "r": "5.3",
    "source": "https://www.peacocktv.com/stream-movies/the-pool-boy",
    "kind": "movie"
  },
  {
    "s": "Peacock",
    "t": "Strung",
    "year": "2026",
    "g": "Psychological thriller",
    "a": "Chloe Bailey, Lynn Whitfield, Lucien Laviscount",
    "d": "A violinist accepts a tutoring job with a wealthy household, then begins to question her safety and her connection to the family’s past.",
    "id": "tt15532464",
    "r": "5.0",
    "source": "https://www.peacocktv.com/watch-online/movies/strung/513c8b74-2ccc-316d-87b6-edd90e3ae6a2",
    "kind": "movie"
  }
];
const services=['Netflix','Apple TV+','Hulu','HBO Max','Peacock'];let filter='All';
const view=document.body.dataset.view;
const isHidden=view==='hidden-series'||view==='hidden-movies'||view==='hidden';
const isMovies=view==='movies'||view==='hidden-movies';
const allTitles=[...shows,...movies];
const displayed=isMovies?movies:shows;
function card(x){return `<article class="card" data-service="${x.s}" data-text="${(x.t+' '+x.a+' '+x.g+' '+x.d).toLowerCase()}"><img class="poster" src="https://images.metahub.space/poster/medium/${x.id}/img" alt="${x.t} poster" loading="lazy" onerror="if(!this.dataset.fallback){this.dataset.fallback='1';this.src='https://image.tmdb.org/t/p/w342/${x.id}.jpg'}else{this.onerror=null;this.src='https://placehold.co/240x360/25292c/c5f36b?text='+encodeURIComponent(this.alt.replace(/ poster$/,''))}"><div class="cardbody"><div class="cardtop"><div class="heading"><h3 class="title">${x.t}</h3>${isHidden?'':`<button class="remove" type="button" aria-label="Hide ${x.t}" title="Hide this title">×</button>`}</div><span class="year">${x.year}</span></div><div class="genre">${isHidden?(x.kind==='movie'?'Movie · ':'Series · '):''}${x.g}</div><p class="cast">${x.a}</p><p class="summary">${x.d}</p><div class="foot"><span class="rating">${x.r?`<b>★ ${x.r}</b><em>/ 10 · IMDb</em>`:`<em>IMDb rating unavailable</em>`}</span><a class="imdb" href="https://www.imdb.com/title/${x.id}/" target="_blank" rel="noopener">IMDb ↗</a></div></div></article>`}

const hiddenTitles=new Set();
const search=document.querySelector('#search'), catalogElement=document.querySelector('#catalog'), count=document.querySelector('#count'), empty=document.querySelector('#empty');
let loaded=false, loadFailed=false;
function render(){
  const q=search.value.toLowerCase().trim();
  let total=0;
  if(loaded){
    catalogElement.innerHTML=services.map(s=>{
      if(filter!=='All'&&filter!==s)return '';
      const arr=displayed.filter(x=>x.s===s&&hiddenTitles.has(x.t)===isHidden&&(!q||(x.t+' '+x.a+' '+x.g+' '+x.d).toLowerCase().includes(q)));
      if(!arr.length)return '';
      total+=arr.length;
      return `<section class="service"><div class="servicehead"><h2>${s}</h2><small>${isHidden?(isMovies?'Hidden movies':'Hidden series'):isMovies?'Curated movies':'Curated series'}</small><span class="n">${arr.length} TITLES</span></div><div class="grid">${arr.map(card).join('')}</div></section>`;
    }).join('');
    // Preserve visibility of any saved titles that are no longer in the catalog.
    if(isHidden&&!isMovies&&filter==='All'){
      const known=new Set(allTitles.map(x=>x.t));
      const unlisted=[...hiddenTitles].filter(t=>!known.has(t)&&(!q||t.toLowerCase().includes(q)));
      if(unlisted.length){
        total+=unlisted.length;
        const section=document.createElement('section');
        section.className='service';
        const heading=document.createElement('h2');heading.textContent='Uncategorized hidden titles';section.append(heading);
        const list=document.createElement('ul');
        unlisted.forEach(t=>{const li=document.createElement('li');li.textContent=t;list.append(li)});
        section.append(list);catalogElement.append(section);
      }
    }
  }else catalogElement.innerHTML='';
  count.textContent=loaded?`${total} ${total===1?'title':'titles'}`:'';
  const hiddenCount=document.querySelector('#hiddenCount');
  if(hiddenCount)hiddenCount.textContent=loaded?String(displayed.filter(x=>hiddenTitles.has(x.t)).length):'…';
  empty.textContent=!loaded?(loadFailed?'Could not load saved titles. Refresh to try again.':'Loading saved titles…'):(isHidden&&!displayed.some(x=>hiddenTitles.has(x.t))?`No hidden ${isMovies?'movies':'series'} yet. Select X on ${isMovies?'Movies':'Series'} to hide a title.`:'No titles match that search.');
  empty.style.display=loaded&&total?'none':'block';
}
async function loadHidden(){
  try{
    const r=await fetch('/api/hidden',{cache:'no-store'});
    if(!r.ok)throw Error('Could not load hidden titles');
    const items=await r.json();
    if(!Array.isArray(items))throw Error('Invalid hidden list');
    hiddenTitles.clear();
    items.forEach(t=>{if(typeof t==='string')hiddenTitles.add(t)});
    loaded=true;loadFailed=false;
  }catch{loadFailed=true;}
  render();
}
search.addEventListener('input',render);
document.querySelectorAll('.pill').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.pill').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');filter=b.dataset.filter;render();
}));
if(!isHidden)catalogElement.addEventListener('click',async e=>{
  const b=e.target.closest('.remove');if(!b||b.disabled)return;
  const title=b.closest('.card').querySelector('.title').textContent;
  b.disabled=true;
  try{
    const r=await fetch('/api/hidden',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title})});
    if(!r.ok)throw Error('Could not save removal');
    hiddenTitles.add(title);render();
  }catch{b.disabled=false;alert('Could not save this removal. Please try again.');}
});
render();
loadHidden();
// Refresh saved state when returning via browser back/forward cache.
window.addEventListener('pageshow',e=>{if(e.persisted)loadHidden()});
