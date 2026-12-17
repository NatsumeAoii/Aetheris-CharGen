/**
 * Personal names for generated companions.
 *
 * Bestiary entries already carry a species/variant name ("Highland
 * Gryphon", "Hearth Pug"). These pools give each generated mount, pet,
 * and summon a name of its own, chosen by tier band in BestiaryEngine:
 * gentle/sturdy names for low tiers, bold/swift names mid-way, and regal
 * names for the great beasts. Light medieval fare throughout.
 *
 * Nested by kind (`pet`/`mount`/`summon`) then tier band — plain name
 * pools, not a display catalogue.
 */
export const COMPANION_NAMES = {
  pet: {
    gentle: [
      'Biscuit', 'Bramble', 'Clover', 'Daisy', 'Ember', 'Fennel', 'Ginger', 'Honey',
      'Juniper', 'Linden', 'Maple', 'Miso', 'Nutmeg', 'Oatmeal', 'Pebble', 'Poppy',
      'Quince', 'Rowan', 'Sorrel', 'Tansy', 'Thistle', 'Tilly', 'Toffee', 'Turnip',
      'Velvet', 'Willow', 'Wren', 'Bree', 'Mabel', 'Pippin',
    ],
    bold: [
      'Ash', 'Baxon', 'Bruno', 'Cinder', 'Dagger', 'Emberfang', 'Fenris', 'Goron',
      'Havik', 'Jasper', 'Koda', 'Locke', 'Magna', 'Niko', 'Onyx', 'Rocco',
      'Ronan', 'Rune', 'Sabre', 'Sten', 'Talon', 'Thorne', 'Vargo', 'Vestra',
      'Wulf', 'Zeke', 'Bodhi', 'Kestrel', 'Rurik', 'Sable',
    ],
    regal: [
      'Aurelian', 'Cassian', 'Constantine', 'Dorian', 'Evander', 'Florian', 'Gideon',
      'Heliodor', 'Isidore', 'Lucian', 'Magnus', 'Oberon', 'Percival', 'Reginald',
      'Sebastian', 'Theodore', 'Valerian', 'Wilhelm', 'Xavier', 'Ambrose',
      'Benedict', 'Casimir', 'Dashiell', 'Emrys', 'Fenwick', 'Galahad',
      'Leander', 'Mortimer', 'Octavian', 'Rafferty',
    ],
  },
  mount: {
    sturdy: [
      'Boulder', 'Bram', 'Bruno', 'Clover', 'Daisy', 'Dumpling', 'Ember', 'Fergus',
      'Gertie', 'Hazel', 'Humphrey', 'Juniper', 'Mabel', 'Martha', 'Milo', 'Nettle',
      'Olaf', 'Pudding', 'Rhubarb', 'Roscoe', 'Sorrel', 'Stew', 'Tansy', 'Thistle',
      'Tobias', 'Turnip', 'Waffles', 'Wilda', 'Yarrow', 'Zelda',
    ],
    swift: [
      'Arrow', 'Breeze', 'Comet', 'Dash', 'Emberwind', 'Fleet', 'Gale', 'Havoc',
      'Jester', 'Kestrel', 'Lark', 'Meridian', 'Nimbus', 'Omen', 'Pace', 'Quiver',
      'Racer', 'Riddle', 'Sirocco', 'Skitter', 'Tempest', 'Vance', 'Velvet', 'Vesper',
      'Whisper', 'Zephyr', 'Cobalt', 'Halcyon', 'Juniper', 'Rune',
    ],
    regal: [
      'Aurelius', 'Balthazar', 'Cassandra', 'Dorian', 'Evander', 'Florian', 'Galahad',
      'Helios', 'Isolde', 'Leonidas', 'Magnus', 'Oberon', 'Percival', 'Regulus',
      'Solstice', 'Theodora', 'Valerian', 'Wilhelm', 'Xanthus', 'Zenith',
      'Ambrose', 'Benedict', 'Casimir', 'Dashiell', 'Emrys', 'Fenwick',
      'Leander', 'Mortimer', 'Octavia', 'Rafferty',
    ],
  },
  summon: {
    gentle: [
      'Alder', 'Amber', 'Briar', 'Cinder', 'Dew', 'Ember', 'Fern', 'Flora',
      'Glen', 'Hazel', 'Ivy', 'Lark', 'Linden', 'Maple', 'Moss', 'Petal',
      'Poppy', 'Rill', 'Rowan', 'Sorrel', 'Thyme', 'Tilly', 'Willow', 'Wisp',
      'Bree', 'Clover', 'Fable', 'Juniper', 'Mira', 'Nila',
    ],
    bold: [
      'Ashen', 'Blaze', 'Cinderfang', 'Dusk', 'Emberclaw', 'Flint', 'Garrick', 'Havoc',
      'Ignis', 'Jasper', 'Kindred', 'Locke', 'Magmar', 'Nether', 'Onyx', 'Pyre',
      'Rune', 'Sable', 'Scorch', 'Shade', 'Slate', 'Thorne', 'Vesper', 'Vex',
      'Wraith', 'Zeal', 'Briarfang', 'Cinderpaw', 'Emberkin', 'Volt',
    ],
    regal: [
      'Aurelia', 'Cassiel', 'Celestine', 'Dorian', 'Evander', 'Faylen', 'Galadriel',
      'Heliodor', 'Isolde', 'Lucian', 'Magnolia', 'Oberon', 'Ophelia', 'Percival',
      'Rhiannon', 'Seraphina', 'Theodora', 'Valeria', 'Wilhelmina', 'Xanthe',
      'Ambrose', 'Benedict', 'Casimir', 'Delphine', 'Emrys', 'Fenwick',
      'Leander', 'Mortimer', 'Octavia', 'Rafferty',
    ],
  },
} as const;
