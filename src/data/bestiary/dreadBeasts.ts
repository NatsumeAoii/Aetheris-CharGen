import type { VariantDef } from '../inventory/types';
import type { PetAvailability, PetClass, PetTier } from './pets';

/**
 * A dread-beast variant. `price` is the size of the bounty posted for it:
 * the guild pays that many gold to whoever proves the beast is dealt with.
 */
export interface DreadBeastVariantDef extends VariantDef {
    /** Bounty paid (in gold) on proof the beast is dealt with. */
    bounty?: number;
}

export type DreadBeastRarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';

/**
 * A creature the world genuinely fears: not a mount, pet, or summon, but
 * the beast whose name empties a road at dusk. Each category has ten named
 * variants. BestiaryEngine rolls one "sworn dread" per character by level.
 */
export interface DreadBeastDef {
    id: string;
    name: string;
    variants: DreadBeastVariantDef[];
    beastClass: PetClass;
    availability: PetAvailability;
    tier: PetTier;
    icon: string;
    habitat: string;
    threat: { stat: string; value: number; type: 'flat' | 'percent' };
    rarity: DreadBeastRarity;
    validRaces?: string[];
    validRoles?: string[];
}

/** Master list of dread beasts, organized by tier and habitat. */
export const DREAD_BEASTS: DreadBeastDef[] = [
    // ==========================================
    // TIER 1 — COMMON DREADS OF THE COUNTRYSIDE
    // ==========================================
    {
        id: 'marsh_dread',
        name: 'Marsh Dread',
        variants: [
            { name: 'Fen Lurker', desc: 'A long shape that slides between reed beds and is gone before the lantern turns. Villages shorten their evenings in its honour.', bounty: 40 },
            { name: 'Mire Snapper', desc: 'A snapping turtle the size of a cart, territorial about a ditch it considers sovereign.', bounty: 35 },
            { name: 'Willow Widow', desc: 'Not a spider but a long-legged marsh bird whose call sounds uncannily like someone saying your name, twice.', bounty: 45 },
            { name: 'Bogmire Hound', desc: 'A mud-caked hound that herds travellers in circles until they politely pay the toll of dignity: a shared lunch.', bounty: 30 },
            { name: 'Reed Queen', desc: 'A stately marsh adder with a crest like a crown. The crown is natural. The stateliness is the problem.', bounty: 60 },
            { name: 'Sinking Toad', desc: 'A toad the size of a sheep that croaks near causeways and causes picturesque traffic jams in both directions.', bounty: 25 },
            { name: 'Leech King', desc: 'A swarm with a leader, or a leader with a swarm; the distinction has never been safely established.', bounty: 50 },
            { name: 'Marsh Lantern', desc: 'Not a lantern. A glow that bobs over the fen and leads the unwary to the deepest pool. Bring a rope and bad manners.', bounty: 55 },
            { name: 'Mud-Eater', desc: 'A patient brown beast that eats fallen fences and waits for bridge tolls in the middle of the road.', bounty: 30 },
            { name: 'The Drowning Bell', desc: 'A bronze bell sunk in the marsh that rings itself at dusk. Divers hear it. So does the whole parish, monthly.', bounty: 70 },
        ],
        beastClass: 'BEAST',
        availability: 'ALL_ROLES',
        tier: 1,
        icon: 'GiSwamp',
        habitat: 'Marshes, fens and slow rivers',
        threat: { stat: 'menace', value: 2, type: 'flat' },
        rarity: 'Common',
    },
    {
        id: 'hedge_dread',
        name: 'Hedge & Garden Dread',
        variants: [
            { name: 'Grumbleboar', desc: 'A garden-destroying boar with strong opinions and a daily appointment with the turnip patch.', bounty: 30 },
            { name: 'Thornbadger', desc: 'A badger armoured in rose thorns that has declared the village green a demilitarised zone, unilaterally.', bounty: 35 },
            { name: 'The Cockatrice Hen', desc: 'A very rude hen whose stare freezes gardeners mid-lecture. The village egg supply suffers accordingly.', bounty: 45 },
            { name: 'Scarecrow Stalker', desc: 'A scarecrow that walks at night, re-arranging itself in more judgemental poses each morning.', bounty: 40 },
            { name: 'Goat Tyrant', desc: 'The miller\'s goat, undefeated in twelve seasons, ruling the lane from behind a laundry line.', bounty: 20 },
            { name: 'Bramble Wolf', desc: 'A wolf made mostly of tangled bramble and confidence, trailing roses wherever it goes.', bounty: 50 },
            { name: 'Vine Strangler', desc: 'A vine that has learned to open gates and is, villagers whisper, holding the well hostage.', bounty: 55 },
            { name: 'The Hog of the Hollow', desc: 'A hollow stump with a hog inside it, or a hog with a stump; the village council has tabled the question for years.', bounty: 30 },
            { name: 'Mole Empire', desc: 'A molehill empire complete with tunnels under the church, ending the careers of three vicars\' knees.', bounty: 25 },
            { name: 'Old Tom (Undead, Allegedly)', desc: 'The inn cat has not aged in nine years and has views. The innkeeper refuses to discuss it.', bounty: 60 },
        ],
        beastClass: 'BEAST',
        availability: 'ALL_ROLES',
        tier: 1,
        icon: 'GiGoblinHead',
        habitat: 'Hedgerows, gardens and country lanes',
        threat: { stat: 'menace', value: 2, type: 'flat' },
        rarity: 'Common',
    },
    // ==========================================
    // TIER 2 — UNCOMMON DREADS
    // ==========================================
    {
        id: 'cave_dread',
        name: 'Cave Dread',
        variants: [
            { name: 'Echo Bat', desc: 'A bat whose shrieks repeat eleven times, confusing every direction and most arguments.', bounty: 80 },
            { name: 'Miner\'s Bane', desc: 'A cave spider the width of a door that collects helmets and has strong views on acoustics.', bounty: 90 },
            { name: 'Tunnel Grazer', desc: 'A blind, pale beast that grazes crystal formations and occasionally the miners\' lunches.', bounty: 70 },
            { name: 'The Listening Stone', desc: 'A formation that repeats miners\' whispered complaints back in the dark, in their own voices.', bounty: 100 },
            { name: 'Cave Bear Matriarch', desc: 'An enormous cave bear who has opinions about the mine, expressed by rearranging the entrance.', bounty: 120 },
            { name: 'Glowworm Shepherd', desc: 'A worm that herds glow-worms across the ceiling like sheep. Miners follow the wrong lights for days.', bounty: 75 },
            { name: 'Subterranean Eel', desc: 'A cave eel living in a flooded shaft, politely refusing all visitors with extreme prejudice.', bounty: 85 },
            { name: 'The Button Collector', desc: 'A glitter-fascinated cave rat that collects buttons, buckles, and one wedding ring of note.', bounty: 60 },
            { name: 'Stalactite Serpent', desc: 'A snake that hangs perfectly still among the stalactites until somebody looks up. Somebody always looks up.', bounty: 110 },
            { name: 'Old Man of the Deep', desc: 'A pale, bearded cave fish of tremendous age, worshipped and sued by miners in roughly equal measure.', bounty: 95 },
        ],
        beastClass: 'BEAST',
        availability: 'ALL_ROLES',
        tier: 2,
        icon: 'GiBat',
        habitat: 'Caves, mines and deep cellars',
        threat: { stat: 'menace', value: 3, type: 'flat' },
        rarity: 'Uncommon',
    },
    {
        id: 'forest_terrors',
        name: 'Forest Terrors',
        variants: [
            { name: 'The Hart of Thorns', desc: 'A stag crowned in briar that leads hunters in circles and releases them, eventually, annoyed.', bounty: 110 },
            { name: 'Widow Pine', desc: 'A pine that rearranges its branches by night into shapes the woodcutters recognise as warnings.', bounty: 130 },
            { name: 'Boar of the Old Oak', desc: 'A patriarch boar of legend, three tusks, four grudges, and a complete map of the forest in his head.', bounty: 100 },
            { name: 'Moth of the Blackwood', desc: 'A moth the size of a cloak that drinks lamplight and leaves woodsmen walking into trees.', bounty: 90 },
            { name: 'The Green Man\'s Hound', desc: 'A leaf-dappled hound that runs with the wild hunt, or ahead of it, herding strays home late.', bounty: 140 },
            { name: 'Tiger of the Mist', desc: 'A striped terror visible only in mist, always closer than the mist suggests.', bounty: 150 },
            { name: 'Entling Bramble', desc: 'A young treant of twelve opinions, all of them about axes, expressed at length and in creaking detail.', bounty: 120 },
            { name: 'The Recluse Bear', desc: 'A bear that has retired from society and resents visitors to its hermitage with hurt dignity.', bounty: 95 },
            { name: 'Mushroom Choir', desc: 'A circle of mushrooms that hums at night in harmony. The harmony is, reportedly, excellent.', bounty: 85 },
            { name: 'King of the Ferns', desc: 'A stag-beetle monarch of tremendous size, enthroned on the forest floor, taxing travellers in crumbs.', bounty: 160 },
        ],
        beastClass: 'BEAST',
        availability: 'ALL_ROLES',
        tier: 2,
        icon: 'GiPineTree',
        habitat: 'Deep forests and haunted woods',
        threat: { stat: 'menace', value: 3, type: 'flat' },
        rarity: 'Uncommon',
    },
    {
        id: 'river_horrors',
        name: 'River Horrors',
        variants: [
            { name: 'The Bridge Troll\'s Cousin', desc: 'A smaller, politer troll who charges for crossing with questions instead of coin.', bounty: 100 },
            { name: 'Kelpie of the Ford', desc: 'A water horse that offers rides to strangers and keeps the interesting ones. The lady\'s hat floats downstream weekly.', bounty: 140 },
            { name: 'Catfish Emperor', desc: 'A whiskered emperor of the deep pool, worshipped by fishers and blamed for every lost boot in the county.', bounty: 90 },
            { name: 'The Drowning Maid', desc: 'A pale figure combing her hair on the rocks who waves at ferrymen. The ferrymen have unionised against waving back.', bounty: 160 },
            { name: 'Weir Warden', desc: 'A beast that collects weir tolls in fish, pride, and occasionally a whole boat, itemised.', bounty: 110 },
            { name: 'Lamprey Parliament', desc: 'A parliament of lampreys that has passed legislation against wading, swimming, and socks.', bounty: 80 },
            { name: 'The River Serpent (Small)', desc: 'Scales down, not terrifying, but punctual: it surfaces at the same bend every market day to watch the unloading.', bounty: 130 },
            { name: 'Otter Tyrant', desc: 'An otter the size of a hound that has cornered the river\'s fish market and set prices accordingly.', bounty: 85 },
            { name: 'The Washer at the Ford', desc: 'A laundry spirit at the ford who washes travellers\' cloaks whether wanted or not, and judges the results aloud.', bounty: 95 },
            { name: 'Flood-Mother', desc: 'A slow, vast shape under the floodwater that decides, annually, which fields it will visit. The fields prep a speech.', bounty: 170 },
        ],
        beastClass: 'ABERRATION',
        availability: 'SPECIFIC_ROLE',
        validRoles: ['Sailor', 'Fisherman', 'Navigator', 'Privateer'],
        tier: 2,
        icon: 'GiSquid',
        habitat: 'Rivers, lakes and flooded ruins',
        threat: { stat: 'menace', value: 3, type: 'flat' },
        rarity: 'Uncommon',
    },
    // ==========================================
    // TIER 3 — RARE DREADS
    // ==========================================
    {
        id: 'mountain_dread',
        name: 'Mountain Dread',
        variants: [
            { name: 'The Avalanche Shepherd', desc: 'A goat-beast of the high passes whose bleating has, thrice, been followed by opinionated weather.', bounty: 220 },
            { name: 'Stone Giant\'s Younger Brother', desc: 'Smaller than giants, larger than grudges. Throws boulders for fun and builds dams for spite.', bounty: 260 },
            { name: 'Griffin of the North Crag', desc: 'A cliff-griffin that taxes mountain roads in goats and has never once accepted the offered mule.', bounty: 240 },
            { name: 'The Falling Rock', desc: 'Not a rock. A mountain goat of tremendous patience that drops rocks on toll evaders with surveyor\'s precision.', bounty: 200 },
            { name: 'Cragwyrm', desc: 'A legless wyrm coiled in the pass, collecting tolls in echoes and occasionally actual gold.', bounty: 300 },
            { name: 'The Ice Widow', desc: 'A great white spider of the permanent snowfields, weaving webs that sing in the wind.', bounty: 230 },
            { name: 'Mountain Echo', desc: 'A voice in the gorge that answers questions in rhyme and charges by the stanza.', bounty: 210 },
            { name: 'The Yeti Postman', desc: 'A white ape that carries letters between high villages for a fee in raisins, undelivered outrageously.', bounty: 190 },
            { name: 'Roclet', desc: 'A roc chick the size of a house that nests on the watchtower and judges the garrison daily.', bounty: 280 },
            { name: 'The Old Toll-Keeper', desc: 'A troll of geological patience who has manned the pass since the kings were young, and intends to outlast the new toll schedule.', bounty: 320 },
        ],
        beastClass: 'BEAST',
        availability: 'ALL_ROLES',
        tier: 3,
        icon: 'GiMountainRoad',
        habitat: 'High passes and rocky crags',
        threat: { stat: 'menace', value: 4, type: 'flat' },
        rarity: 'Rare',
    },
    {
        id: 'undead_dread',
        name: 'Undead Dread',
        variants: [
            { name: 'The Barrow Knight', desc: 'A knight in rusted armour who rises on foggy nights to patrol the road he died protecting.', bounty: 350 },
            { name: 'Mother Gravesong', desc: 'A singing corpse in a churchyard who remembers every funeral and joins in, slightly ahead of the beat.', bounty: 300 },
            { name: 'The Headless Sexton', desc: 'Still digging. Still complaining about the tools. The sexton\'s union has been notified.', bounty: 280 },
            { name: 'Wight of the Wet Barrow', desc: 'A waterlogged barrow-wight who rises with the marsh mist to collect a debt of ten years\' rent.', bounty: 330 },
            { name: 'The Chained Ghoul', desc: 'A ghoul chained by its own family to a crypt door as a burglar alarm. It works. Nobody visits.', bounty: 310 },
            { name: 'Sir Pellinore (Deceased)', desc: 'A courteous skeleton who challenges travellers to chess for their passage, and remembers every game.', bounty: 290 },
            { name: 'The Weeping Statue', desc: 'A cemetery statue that weeps on the anniversary of a murder nobody admits to remembering.', bounty: 340 },
            { name: 'Banshee of the Parish', desc: 'A wailing presence at the parish boundary announcing deaths a week early, every time, without charge.', bounty: 360 },
            { name: 'The Undying Sexton\'s Cat', desc: 'A cat that has died nine times by local counting and returned each time angrier and better groomed.', bounty: 250 },
            { name: 'Grandfather Barrow', desc: 'An ancestral barrow mound that walks a few paces each year toward the village, to everyone\'s concern.', bounty: 400 },
        ],
        beastClass: 'UNDEAD',
        availability: 'ALL_ROLES',
        tier: 3,
        icon: 'GiDeathSkull',
        habitat: 'Graveyards, barrows and haunted crypts',
        threat: { stat: 'menace', value: 5, type: 'flat' },
        rarity: 'Rare',
    },
    // ==========================================
    // TIER 4 — EPIC DREADS
    // ==========================================
    {
        id: 'sea_horrors',
        name: 'Sea Horrors',
        variants: [
            { name: 'The Kraken\'s Nephew', desc: 'Smaller than the legends, larger than the harbour. Supervises shipping from a respectful distance of one mile.', bounty: 800 },
            { name: 'Widow of the Wreck Coast', desc: 'A siren who sings ships onto rocks and then apologises with excellent baking left on the beach.', bounty: 750 },
            { name: 'The Leviathan Calf', desc: 'A young leviathan at play in the shipping lanes, booming like a foghorn with enthusiasm.', bounty: 900 },
            { name: 'Captain Cuttle\'s Revenge', desc: 'A giant cuttlefish with a grudge against a specific admiral, itemised in ink.', bounty: 700 },
            { name: 'The Drowned Bell', desc: 'A church bell on the harbour floor that tolls before every wreck, including, once, its own retrieval.', bounty: 850 },
            { name: 'Harpplayer', desc: 'A sea-harp creature whose music steers ships by miles off course unless the crew sings back, in tune, immediately.', bounty: 720 },
            { name: 'The Tide Serpent', desc: 'A serpent that swims the tide line nightly, collecting lost anchors and answering to "Your Serpency".', bounty: 820 },
            { name: 'Barnacle King', desc: 'A crab the size of a longboat, enthroned on a wreck, taxing the tides themselves.', bounty: 780 },
            { name: 'The Widow\'s Lantern', desc: 'A light at sea that moves against the wind and has wrecked a hundred press gangs\' evenings.', bounty: 680 },
            { name: 'Grandmother Kraken', desc: 'The original. Retired. Gardens her reef and receives harbour dues in politely worded letters and barrels.', bounty: 1200 },
        ],
        beastClass: 'ABERRATION',
        availability: 'SPECIFIC_ROLE',
        validRoles: ['Sailor', 'Privateer', 'Fisherman', 'Navigator'],
        tier: 4,
        icon: 'GiGiantSquid',
        habitat: 'Open sea and harbour approaches',
        threat: { stat: 'menace', value: 7, type: 'flat' },
        rarity: 'Epic',
    },
    {
        id: 'sky_terrors',
        name: 'Sky Terrors',
        variants: [
            { name: 'The Roc of the Falls', desc: 'A roc nesting by the great falls, providing plate-sized eggs and a permanent no-fly zone.', bounty: 700 },
            { name: 'Storm Eagle', desc: 'An eagle that rides thunderheads and announces storms to villages by shouting, accurately, in advance.', bounty: 650 },
            { name: 'The Griffon Tithe', desc: 'A griffon that collects a yearly tithe of sheep, posted in advance, itemised, and entirely non-negotiable.', bounty: 780 },
            { name: 'Cloud Serpent', desc: 'A serpent living inside its own personal weather, drifting between valleys and complaining about the rain it causes.', bounty: 820 },
            { name: 'The Harpy Parliament', desc: 'A parliament of harpies debating crop policy over farmland, and winning, daily.', bounty: 600 },
            { name: 'Wyvern of the Watchtower', desc: 'A wyvern occupying the tallest tower in the province. The watch uses the second tower now, and grumbles.', bounty: 880 },
            { name: 'Mother of Kites', desc: 'A kite of monstrous span whose shadow has closed markets, markets have reopened, and the shadow has opinions.', bounty: 640 },
            { name: 'The Falling Star (Bipedal)', desc: 'A star-fallen creature that lands with an opinion and a crater, then wanders, collecting admirers and confusion.', bounty: 950 },
            { name: 'Vulture King', desc: 'A vulture the size of a carriage king of the carrion plains, above every deliberation and entirely unbothered.', bounty: 720 },
            { name: 'The Sky Whale', desc: 'A whale that swims the upper air between peaks, singing through whole valleys on its twice-yearly migration.', bounty: 1050 },
        ],
        beastClass: 'MAGICAL',
        availability: 'ALL_ROLES',
        tier: 4,
        icon: 'GiEagleHead',
        habitat: 'Cliffs, towers and stormy skies',
        threat: { stat: 'menace', value: 7, type: 'flat' },
        rarity: 'Epic',
    },
    {
        id: 'winter_dread',
        name: 'Winter Dread',
        variants: [
            { name: 'The White Wolf', desc: 'A wolf that arrives with the first snow and leaves with the last, accepting tribute of unattended sausages.', bounty: 620 },
            { name: 'Ice Widow Spider', desc: 'A spider that weaves webs of frost across passes, taxing travellers in mittens and hot words.', bounty: 680 },
            { name: 'The Frost Giant\'s Hound', desc: 'A hound of giant size and puppy manners, attached to a giant of excellent intentions and poor recall.', bounty: 800 },
            { name: 'Revenant of the Frozen Lake', desc: 'A shape under the ice that knocks politely, twice, before the lake cracks in the wrong places.', bounty: 740 },
            { name: 'The Blizzard Shepherd', desc: 'A white ape that herds lost travellers into snowdrifts and keeps them there, warm-ish, until scolded by spring.', bounty: 660 },
            { name: 'Winter Hart', desc: 'A hart of ice-blue antlers whose breath fogs whole valleys and whose footprints fill with snow instantly.', bounty: 700 },
            { name: 'Yeti Matriarch', desc: 'A yeti elder who has run the high villages\' mail service for decades and accepts payment in dried fish.', bounty: 760 },
            { name: 'The Cold', desc: 'Not a beast. The cold itself, with a face in the frost on the inside of the window, breathing the chimney smoke backward.', bounty: 900 },
            { name: 'Ice Serpent', desc: 'A serpent under the river ice that surfaces to inspect ice-fishers and disapprove, audibly, through the frozen surface.', bounty: 720 },
            { name: 'Grandmother of the Snows', desc: 'A great white bear of legend, seen once a generation, always walking away from purpose.', bounty: 1100 },
        ],
        beastClass: 'BEAST',
        availability: 'ALL_ROLES',
        tier: 4,
        icon: 'GiWolfHead',
        habitat: 'Snowfields and frozen passes',
        threat: { stat: 'menace', value: 7, type: 'flat' },
        rarity: 'Epic',
    },
    // ==========================================
    // TIER 5 — LEGENDARY DREADS
    // ==========================================
    {
        id: 'dragon_kinds',
        name: 'Dragon Kinds',
        variants: [
            { name: 'Young Red Tyrant', desc: 'A young red dragon collecting a proud hoard of mostly kitchenware, valued by volume and sentiment equally.', bounty: 2400 },
            { name: 'The Bookwyrm', desc: 'A small dragon infesting the university library, hoarding overdue books and quoting fines in Latin.', bounty: 1800 },
            { name: 'Swamp Wyrm Elder', desc: 'An ancient swamp dragon that taxes the marsh road in songs, sweets, and one (1) act of honesty.', bounty: 2200 },
            { name: 'Frostwyrm of the Deep', desc: 'A frost dragon asleep under the lake, dreaming weather at the fishing villages above.', bounty: 2600 },
            { name: 'The Thespian Drake', desc: 'A drake that performs soliloquies from the cliff above the amphitheatre and boos hecklers creatively.', bounty: 1900 },
            { name: 'Goldmaw', desc: 'A dragon whose hoard is entirely other dragons\' lost teeth, catalogued with a jeweller\'s devotion.', bounty: 2800 },
            { name: 'The Polite Wyvern', desc: 'A wyvern with impeccable manners that asks permission before roosting on a roof, and waits, enormous, for the answer.', bounty: 2100 },
            { name: 'Emberwing Matriarch', desc: 'Matriarch of a volcano lair, mother of eleven, collector of volcano insurance policies she has also written.', bounty: 3000 },
            { name: 'The Last Librarian', desc: 'A dragon librarian of a ruined city, shelving the ashes in alphabetical order and fining everyone, forever.', bounty: 2500 },
            { name: 'Grandfather Dragon', desc: 'The oldest dragon in the chronicles, now mostly legend, mostly scales, and entirely uninterested in being slain on schedule.', bounty: 5000 },
        ],
        beastClass: 'DRACONIC',
        availability: 'ALL_ROLES',
        tier: 5,
        icon: 'GiDragonHead',
        habitat: 'Mountain lairs and old battlefields',
        threat: { stat: 'menace', value: 10, type: 'flat' },
        rarity: 'Legendary',
    },
    {
        id: 'fey_dread',
        name: 'Fey Dread',
        variants: [
            { name: 'The Tithe Collector', desc: 'A fey lord who collects the tithe of laughter, first-born nicknames, and one (1) honest secret per village per year.', bounty: 2000 },
            { name: 'Queen of the Borrowed Crown', desc: 'A fey queen wearing a crown borrowed from a mortal king three centuries ago. The interest is visible from the road.', bounty: 2600 },
            { name: 'The Knight of Thorns', desc: 'A fey knight in rose armour who challenges travellers to riddles and keeps the wrong answers as furniture.', bounty: 2100 },
            { name: 'Mother of Mists', desc: 'A fey matriarch who rolls the mist into valleys like a duvet and tucks in the whole parish without asking.', bounty: 1900 },
            { name: 'The Changeling Court', desc: 'A court that swaps cradles, cups, and occasionally whole wedding parties, then issues charming receipts.', bounty: 2300 },
            { name: 'Lord of the Long Game', desc: 'A fey lord playing a centuries-long game of chess with the seasons. Winter, this year, is losing.', bounty: 2700 },
            { name: 'The Briar Duchess', desc: 'A duchess of the thorn hedge whose ballroom is a briar palace no guest has politely left for a hundred years.', bounty: 2200 },
            { name: 'Grandmother Spiderweb', desc: 'A fey grandmother weaving the kingdom\'s stories into a web only children can see whole, and only sometimes.', bounty: 2400 },
            { name: 'The Piper of Echoes', desc: 'A piper whose tune makes every listener hear the song they most wanted, personalized, unfortunately, by memory.', bounty: 2000 },
            { name: 'The Seelie Tax', desc: 'The bright court itself, arriving annually to collect wonder in person, with hymn sheets.', bounty: 3200 },
        ],
        beastClass: 'FEY',
        availability: 'ALL_ROLES',
        tier: 5,
        icon: 'GiFairyWings',
        habitat: 'Fey courts, standing stones and twilight woods',
        threat: { stat: 'menace', value: 10, type: 'flat' },
        rarity: 'Legendary',
    },
    {
        id: 'desert_dread',
        name: 'Desert Dread',
        variants: [
            { name: 'The Sandwyrm', desc: 'A worm of the deep dunes that surfaces where caravans are readiest and accepts their cargo as tribute, itemised.', bounty: 2100 },
            { name: 'Mirage Court', desc: 'A court of mirages that appears at noon over the oasis and holds excellent, entirely imaginary, banquets.', bounty: 1700 },
            { name: 'The Thirst Giant', desc: 'A giant who has cornered every well on the road and charges in stories, which he collects with feelings.', bounty: 2300 },
            { name: 'Scorpion King', desc: 'A scorpion the size of a war-wagon, enthroned in a ruined temple, ruling the pass with complete indifference.', bounty: 2000 },
            { name: 'The Sun-Eater', desc: 'A great bird that practices eclipsing the sun over the salt flats for fun, to the schedule\'s sorrow.', bounty: 2500 },
            { name: 'Dust Devil Shepherd', desc: 'A spirit shepherd who herds dust devils like sheep across the plain and scolds caravans for straying.', bounty: 1800 },
            { name: 'The Buried Tyrant', desc: 'A sand-buried tyrant-beast whose back forms the dune the guides warn about by name.', bounty: 2600 },
            { name: 'Oasis Guardian', desc: 'A guardian beast of the last oasis, polite to pilgrims, absolute to poachers, and punctual with the shade.', bounty: 1900 },
            { name: 'The Glass Serpent', desc: 'A serpent of fused glass that sings in the heat and has melted, historically, several arguments.', bounty: 2200 },
            { name: 'Grandfather of Dunes', desc: 'The oldest desert beast, a walking dune with opinions, moving one furrow per generation toward the sea.', bounty: 3400 },
        ],
        beastClass: 'BEAST',
        availability: 'SPECIFIC_ROLE',
        validRoles: ['Monster Hunter', 'Ranger', 'Nomad', 'Scout'],
        tier: 5,
        icon: 'GiScorpionTail',
        habitat: 'Deserts and ruined temples',
        threat: { stat: 'menace', value: 10, type: 'flat' },
        rarity: 'Legendary',
    },
    // ==========================================
    // TIER 6 — MYTHIC DREADS
    // ==========================================
    {
        id: 'crypt_horrors',
        name: 'Crypt Horrors',
        variants: [
            { name: 'The First King (Undead)', desc: 'The founding king, undying, still ruling his barrow court with a tax ledger nobody living can read.', bounty: 6000 },
            { name: 'Mother of Wights', desc: 'A barrow-mother whose court of wights holds session nightly to hear grievances against the living, filed in triplicate.', bounty: 5500 },
            { name: 'The Corpse Emperor', desc: 'An emperor of the unburied, enthroned in a mass grave, collecting tolls in memories from the road above.', bounty: 6500 },
            { name: 'The Bell of the Deep Crypt', desc: 'A bell in a flooded crypt that tolls for the dead by name, in order, and has reached the living twice.', bounty: 5200 },
            { name: 'Saint of the Hollow Church', desc: 'A saint unearthed wrong, who preaches nightly to an empty nave in a voice like settling earth.', bounty: 5800 },
            { name: 'The Ledger of the Dead', desc: 'A bookkeeper ghost who audits the parish records of the living and finds them, year after year, wanting.', bounty: 5000 },
            { name: 'Queen of the Catacombs', desc: 'A queen in a marble gown, holding court among the niches, receiving petitions from the recently dead and the very lost.', bounty: 6200 },
            { name: 'The Drowned Abbot', desc: 'An abbot drowned in his own flooded cellar, still ringing the office bell for a monastery that diagrams itself around him.', bounty: 5400 },
            { name: 'Grandfather Death', desc: 'A figure in a grey coat who collects the parish dead politely, in person, with tea afterwards. Nobody refuses tea.', bounty: 7000 },
            { name: 'The Last Entombed', desc: 'The first and last king of the under-kingdom, buried with the keys to a door nobody living will open, including, pointedly, this one.', bounty: 8000 },
        ],
        beastClass: 'UNDEAD',
        availability: 'SPECIFIC_ROLE',
        validRoles: ['Monster Hunter', 'Exorcist', 'Crusader', 'Inquisitor'],
        tier: 6,
        icon: 'GiGhost',
        habitat: 'Ancient crypts and mass graves',
        threat: { stat: 'menace', value: 14, type: 'flat' },
        rarity: 'Mythic',
    },
    {
        id: 'abyssal_dread',
        name: 'Abyssal Dread',
        variants: [
            { name: 'The Throne of Coals', desc: 'A fiendish court seated in a crater, trying the living for rudeness with excellent procedure and terrible catering.', bounty: 7000 },
            { name: 'Grand Inquisitor of Embers', desc: 'An infernal inquisitor auditing souls for paperwork errors, with a fine, fair process and a very long queue.', bounty: 6500 },
            { name: 'The Merchant of Names', desc: 'A devil who trades in true names at a well-run exchange, with receipts, and is expanding into first names.', bounty: 6800 },
            { name: 'Mother of Thorns (Infernal)', desc: 'A fiendish mother of thorned legions, holding her court in a briar that burns politely and never goes out.', bounty: 7200 },
            { name: 'The Tax-Farmer of Souls', desc: 'A devil who farms soul-tax in the borderlands between kingdoms, with a ledger and absolutely no mercy for arithmetic.', bounty: 6400 },
            { name: 'Saint of the Ashen Choir', desc: 'A fallen choir-saint conducting the damned in harmony, seasonally, in a cathedral of cinders.', bounty: 6600 },
            { name: 'The Grand Auditor', desc: 'An auditor of the deep accounts, here to reconcile a century of small bargains, itemized, with interest compounding nightly.', bounty: 7500 },
            { name: 'Duchess of the Bramble Court', desc: 'A duchess whose court of thorns adjudicates broken promises, and whose briars keep excellent minutes.', bounty: 7100 },
            { name: 'The Keeper of Little Doors', desc: 'A fiend who keeps every small door ever left ajar, and opens them, annually, to check on the tenants.', bounty: 6900 },
            { name: 'The First Debtor', desc: 'The original debtor of the deep accounts, enthroned in paperwork, dictating terms to devils who have forgotten to collect.', bounty: 9000 },
        ],
        beastClass: 'DEMONIC',
        availability: 'SPECIFIC_ROLE',
        validRoles: ['Monster Hunter', 'Exorcist', 'Crusader', 'Inquisitor', 'Zealot'],
        tier: 6,
        icon: 'GiDevilMask',
        habitat: 'Battlefields stained black with old sorcery',
        threat: { stat: 'menace', value: 14, type: 'flat' },
        rarity: 'Mythic',
    },
    {
        id: 'world_eaters',
        name: 'World-Eaters',
        variants: [
            { name: 'The Horizon Serpent', desc: 'A serpent so long its head and tail have never met, swimming the horizon like a rumour with scales.', bounty: 12000 },
            { name: 'Mother of Storms', desc: 'The storm that all storms consult, enthroned over the meeting of winds, taking appointments in hail.', bounty: 11000 },
            { name: 'The Eater of Maps', desc: 'A beast that collects maps and eats the parts where it lives, which keeps growing.', bounty: 10500 },
            { name: 'Old Father Winter', desc: 'Winter itself, personalised and opinionated, retiring annually to the far north with increasing reluctance.', bounty: 11800 },
            { name: 'The Devourer of Bridges', desc: 'A beast that has eaten nine bridges and is, by local estimate, two bridges from a completed set.', bounty: 10200 },
            { name: 'Sovereign of the Deep Places', desc: 'A sovereign of the under-deeps, ruling an empire of echoes, receiving ambassadors from earthquakes.', bounty: 11500 },
            { name: 'The Last Leviathan', desc: 'The final leviathan, elder of the outer sea, receiving a delegation of harbours annually and answering, in weather.', bounty: 13000 },
            { name: 'Eater of Finished Things', desc: 'A beast that consumes anything completed — songs, harvests, arguments — and is therefore very well read.', bounty: 10800 },
            { name: 'The Mountain That Walks', desc: 'A mountain with legs, on a slow migration the chronicles measure in centuries and farmers measure in fences.', bounty: 12500 },
            { name: 'The World\'s Last Argument', desc: 'Not a beast so much as a disagreement the size of a county, with scales, teeth, and a publishing schedule.', bounty: 14000 },
        ],
        beastClass: 'MYTHIC',
        availability: 'SPECIFIC_ROLE',
        validRoles: ['Monster Hunter', 'Titan Slayer', 'Ranger', 'Dragon Sage'],
        tier: 6,
        icon: 'GiSpikedDragonHead',
        habitat: 'Where the oldest maps simply stop',
        threat: { stat: 'menace', value: 16, type: 'flat' },
        rarity: 'Mythic',
    },
];
