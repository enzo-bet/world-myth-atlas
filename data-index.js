// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  god: { n: "Gods and goddesses", count: 613, min: 10, person: 0, f: ["Domain", "Parents", "Partner", "Symbol"] },
  mythology: { n: "Mythologies and pantheons", count: 25, min: 5, person: 0, f: ["Religion", "Culture"] },
  hero: { n: "Heroes and legendary figures", count: 1055, min: 12, person: 0, f: ["Mythology", "Culture", "Family"] },
  creature: { n: "Mythical creatures", count: 292, min: 8, person: 0, f: ["Mythology", "Culture", "Appears in"] },
  spirit: { n: "Spirits, ghosts, angels and demons", count: 156, min: 8, person: 0, f: ["Religion", "Mythology", "Appears in"] },
  story: { n: "Myths, legends and tales", count: 167, min: 8, person: 0, f: ["Author", "Characters", "Language"] },
  place: { n: "Legendary places", count: 190, min: 6, person: 0, f: ["Mythology", "Appears in"] },
  object: { n: "Legendary and magical objects", count: 86, min: 5, person: 0, f: ["Owner", "Mythology", "Appears in"] },
  society: { n: "Secret societies", count: 56, min: 6, person: 0, f: ["Founded by", "Headquarters"] },
  esoteric: { n: "Esoteric and new religious movements", count: 71, min: 15, person: 0, f: ["Founded by", "Influenced by"] },
  grimoire: { n: "Grimoires and occult books", count: 8, min: 4, person: 0, f: ["Author", "Language"] },
  divination: { n: "Divination and magic", count: 68, min: 10, person: 0, f: ["Part of", "Uses"] },
  world: { n: "Fantasy worlds and places", count: 165, min: 8, person: 0, f: ["Creator", "Appears in", "Universe"] },
  race: { n: "Fantasy races and beings", count: 140, min: 6, person: 0, f: ["Creator", "Appears in", "Universe"] },
  occultist: { n: "Occultists, alchemists and astrologers", count: 269, min: 15, person: 1, f: ["Known for", "Movement"] },
  folklorist: { n: "Folklorists and mythographers", count: 229, min: 12, person: 1, f: ["Notable work", "Movement"] }
};
